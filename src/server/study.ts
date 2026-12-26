import { createHash } from "node:crypto";

import type { PrismaClient } from "../../generated/prisma";

type Db = PrismaClient | Parameters<Parameters<PrismaClient["$transaction"]>[0]>[0];

const TZ = "Africa/Casablanca";
const DAY = 86_400_000;
export const dayKey = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD

/** Leitner boxes: days until the next review after a correct answer in box N. Box 6 = mastered. */
const INTERVAL_DAYS: Record<number, number> = { 1: 1, 2: 3, 3: 7, 4: 16, 5: 35 };
export const MASTERED_BOX = 6;
/** A wrong answer comes back 10 minutes later, in box 1. */
const RETRY_MS = 10 * 60 * 1000;

export async function markStudy(db: Db, userId: string) {
  const day = dayKey();
  await db.studyDay.upsert({
    where: { userId_day: { userId, day } },
    create: { userId, day },
    update: { count: { increment: 1 } },
  });
}

/** After an exam: missed questions enter (or go back to box 1 of) the review deck; known ones move up. */
export async function recordExamAnswers(db: Db, userId: string, results: { id: string; correct: boolean }[]) {
  const wrong = results.filter((r) => !r.correct).map((r) => r.id);
  const right = results.filter((r) => r.correct).map((r) => r.id);
  const now = new Date();
  for (const questionId of wrong) {
    await db.reviewItem.upsert({
      where: { userId_questionId: { userId, questionId } },
      create: { userId, questionId, box: 1, dueAt: now },
      update: { box: 1, dueAt: now, wrongCount: { increment: 1 } },
    });
  }
  if (right.length) {
    const items = await db.reviewItem.findMany({ where: { userId, questionId: { in: right }, box: { lt: MASTERED_BOX } } });
    for (const it of items) await db.reviewItem.update({ where: { id: it.id }, data: nextBox(it.box, true) });
  }
}

export function nextBox(box: number, correct: boolean) {
  if (!correct) return { box: 1, dueAt: new Date(Date.now() + RETRY_MS) };
  const nb = Math.min(MASTERED_BOX, box + 1);
  return { box: nb, dueAt: new Date(Date.now() + (INTERVAL_DAYS[box] ?? 60) * DAY) };
}

/** Current streak in days from the study days (today may still be empty) plus attempt days. */
export function streakFrom(days: Set<string>) {
  let streak = 0;
  for (let i = 0; i < 1000; i++) {
    const k = dayKey(new Date(Date.now() - i * DAY));
    if (days.has(k)) streak++;
    else if (i > 0 || streak > 0) break;
  }
  return streak;
}

/**
 * Question of the day: the same for every student of a specialty (or of the free exams), chosen
 * from the day and the scope so it changes every day without storing anything.
 */
export async function pickDailyQuestion(db: PrismaClient, categoryId: string | null) {
  const where = categoryId
    ? { exam: { published: true, categoryId } }
    : { exam: { published: true, isFree: true, category: { published: true } } };
  const count = await db.question.count({ where });
  if (!count) return null;
  const day = dayKey();
  const h = createHash("sha256").update(`${day}:${categoryId ?? "free"}`).digest();
  const skip = h.readUInt32BE(0) % count;
  return db.question.findFirst({
    where,
    orderBy: { id: "asc" },
    skip,
    select: { id: true, text: true, options: true, answer: true, explanation: true, exam: { select: { title: true, lang: true, category: { select: { name: true } } } } },
  });
}

/** Share of the other candidates (best score on this exam) that this score beats. */
export async function percentileFor(db: PrismaClient, examId: string, userId: string, score: number) {
  const rows = await db.$queryRaw<{ beaten: bigint; others: bigint }[]>`
    SELECT COUNT(*) FILTER (WHERE best < ${score}) AS beaten, COUNT(*) AS others
    FROM (SELECT "userId", MAX(score) AS best FROM "Attempt" WHERE "examId" = ${examId} AND "userId" <> ${userId} GROUP BY "userId") t`;
  const others = Number(rows[0]?.others ?? 0);
  const beaten = Number(rows[0]?.beaten ?? 0);
  // Below 5 other candidates the figure means little: hide it
  return others >= 5 ? { beatPct: Math.round((beaten / others) * 100), others } : null;
}

export type BadgeDef = { id: string; label: string; hint: string; icon: string; earned: boolean };

export function badges(s: { exams: number; attempts: number; bestScore: number; streak: number; bestStreak: number; mastered: number; dailyRight: number }): BadgeDef[] {
  return [
    { id: "first", label: "البداية", hint: "أول امتحان تجريبي", icon: "flag", earned: s.attempts >= 1 },
    { id: "ten", label: "مثابر", hint: "10 امتحانات مختلفة", icon: "medal", earned: s.exams >= 10 },
    { id: "s16", label: "ممتاز", hint: "نقطة 16/20 أو أكثر", icon: "star", earned: s.bestScore >= 16 },
    { id: "st3", label: "3 أيام", hint: "سلسلة 3 أيام متتالية", icon: "flame", earned: s.bestStreak >= 3 },
    { id: "st7", label: "أسبوع كامل", hint: "سلسلة 7 أيام", icon: "flame", earned: s.bestStreak >= 7 },
    { id: "st30", label: "شهر بلا انقطاع", hint: "سلسلة 30 يوما", icon: "crown", earned: s.bestStreak >= 30 },
    { id: "m25", label: "لا أكرر أخطائي", hint: "25 خطأ متقنا في المراجعة", icon: "brain", earned: s.mastered >= 25 },
    { id: "d10", label: "سؤال اليوم", hint: "10 أجوبة صحيحة لسؤال اليوم", icon: "sun", earned: s.dailyRight >= 10 },
  ];
}

/** Longest run of consecutive days in the set. */
export function bestStreakFrom(days: Set<string>) {
  const sorted = [...days].sort();
  let best = 0, run = 0, prev: number | null = null;
  for (const k of sorted) {
    const t = Date.parse(`${k}T12:00:00Z`);
    run = prev !== null && Math.round((t - prev) / DAY) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  return best;
}
