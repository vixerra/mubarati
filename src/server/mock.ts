import { createHash } from "node:crypto";

import type { PrismaClient } from "../../generated/prisma";

type Db = PrismaClient;

export type PaperItem = { id: string; part: "common" | "spec"; examId: string };
export type Breakdown = {
  parts: { common: { correct: number; total: number }; spec: { correct: number; total: number } };
  topics: { examId: string; title: string; part: "common" | "spec"; correct: number; total: number }[];
};

/** Format of the on-demand full mock exam: like the written QCM of most ministries. */
export const MOCK_FORMAT = { common: 20, spec: 40, minPerQuestion: 1.5 };
export const DIAGNOSTIC_FORMAT = { common: 5, spec: 15, minPerQuestion: 1 };
/** Free accounts get one full mock exam to try the format. */
export const FREE_MOCKS = 1;
/** Late submissions are accepted for this long after the timer (network, slow phones). */
export const GRACE_MS = 2 * 60_000;

/** Deterministic random generator from a string, so a national paper is the same for everyone. */
function rng(seed: string) {
  let h = createHash("sha256").update(seed).digest().readUInt32BE(0) || 1;
  return () => {
    h ^= h << 13; h >>>= 0;
    h ^= h >> 17;
    h ^= h << 5; h >>>= 0;
    return h / 0x1_0000_0000;
  };
}
function shuffleWith<T>(arr: readonly T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** Takes `n` questions spread evenly over the exams (topics), round-robin. */
function spread(banks: { examId: string; ids: string[] }[], n: number, rand: () => number) {
  const queues = shuffleWith(banks, rand).map((b) => ({ examId: b.examId, ids: shuffleWith(b.ids, rand) }));
  const out: { id: string; examId: string }[] = [];
  while (out.length < n && queues.some((q) => q.ids.length)) {
    for (const q of queues) {
      const id = q.ids.pop();
      if (id) out.push({ id, examId: q.examId });
      if (out.length >= n) break;
    }
  }
  return out;
}

/**
 * Draws a paper for a specialty: common test first, then the specialty, each spread over its exams.
 * With a seed (national mock) the same seed gives the same paper.
 */
export async function buildPaper(db: Db, categoryId: string, f: { common: number; spec: number }, seed?: string) {
  const exams = await db.exam.findMany({
    where: { categoryId, published: true },
    select: { id: true, isCommon: true, questions: { select: { id: true } } },
  });
  const rand = seed ? rng(seed) : Math.random;
  const bank = (common: boolean) => exams.filter((e) => e.isCommon === common).map((e) => ({ examId: e.id, ids: e.questions.map((q) => q.id) }));
  const common = spread(bank(true), f.common, rand).map((q) => ({ ...q, part: "common" as const }));
  const spec = spread(bank(false), f.spec, rand).map((q) => ({ ...q, part: "spec" as const }));
  return [...common, ...spec] satisfies PaperItem[];
}

export const parsePaper = (s: string): PaperItem[] => {
  try {
    const v = JSON.parse(s) as unknown;
    return Array.isArray(v) ? (v as PaperItem[]) : [];
  } catch {
    return [];
  }
};
export const parseAnswers = (s: string): Record<string, number> => {
  try {
    const v = JSON.parse(s) as unknown;
    return v && typeof v === "object" ? (v as Record<string, number>) : {};
  } catch {
    return {};
  }
};

/** Grades a paper: score out of 20, per part and per topic, and the per-question results. */
export async function gradePaper(db: Db, paper: PaperItem[], answers: Record<string, number>) {
  const qs = await db.question.findMany({
    where: { id: { in: paper.map((p) => p.id) } },
    select: { id: true, answer: true, explanation: true, exam: { select: { id: true, title: true } } },
  });
  const byId = new Map(qs.map((q) => [q.id, q]));
  const parts: Breakdown["parts"] = { common: { correct: 0, total: 0 }, spec: { correct: 0, total: 0 } };
  const topics = new Map<string, Breakdown["topics"][number]>();
  const results: { id: string; choice: number | null; answer: number; correct: boolean; explanation: string }[] = [];
  for (const p of paper) {
    const q = byId.get(p.id);
    if (!q) continue; // question deleted since the paper was drawn
    const choice = typeof answers[p.id] === "number" ? answers[p.id]! : null;
    const correct = choice === q.answer;
    results.push({ id: q.id, choice, answer: q.answer, correct, explanation: q.explanation });
    parts[p.part].total++;
    if (correct) parts[p.part].correct++;
    const t = topics.get(q.exam.id) ?? { examId: q.exam.id, title: q.exam.title, part: p.part, correct: 0, total: 0 };
    t.total++;
    if (correct) t.correct++;
    topics.set(q.exam.id, t);
  }
  const correct = results.filter((r) => r.correct).length;
  const total = results.length;
  const score = total ? Math.round((correct / total) * 200) / 10 : 0;
  return { results, correct, total, score, breakdown: { parts, topics: [...topics.values()] } satisfies Breakdown };
}

export type SessionStatus = "upcoming" | "live" | "closed";
export const sessionStatus = (s: { startsAt: Date | string; endsAt: Date | string }, now = Date.now()): SessionStatus =>
  now < new Date(s.startsAt).getTime() ? "upcoming" : now <= new Date(s.endsAt).getTime() ? "live" : "closed";

/** National ranking of a session for one specialty (submitted attempts, best first). */
export async function sessionRanking(db: Db, sessionId: string, categoryId: string) {
  return db.mockAttempt.findMany({
    where: { sessionId, categoryId, submittedAt: { not: null } },
    orderBy: [{ score: "desc" }, { submittedAt: "asc" }],
    select: { id: true, userId: true, score: true, correct: true, total: true, user: { select: { name: true } } },
  });
}

/** "Ahmed Benali" → "Ahmed B." for public rankings. */
export const shortName = (n: string | null | undefined) => {
  const parts = (n ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "مترشح";
  return parts.length > 1 ? `${parts[0]} ${parts[1]![0]}.` : parts[0]!;
};
