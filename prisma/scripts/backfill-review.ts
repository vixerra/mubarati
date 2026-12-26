/**
 * One-off: fills each student's "Mes erreurs" deck with the questions they missed in past exams.
 * Only adds missing rows (never changes existing review items), so it can be run again safely.
 *   npx tsx prisma/scripts/backfill-review.ts
 */
import { PrismaClient } from "../../generated/prisma";

const db = new PrismaClient();

async function main() {
  const attempts = await db.attempt.findMany({ select: { userId: true, examId: true, answers: true }, orderBy: { createdAt: "asc" } });
  const examIds = [...new Set(attempts.map((a) => a.examId))];
  const questions = await db.question.findMany({ where: { examId: { in: examIds } }, select: { id: true, answer: true } });
  const answerOf = new Map(questions.map((q) => [q.id, q.answer]));

  const missed = new Map<string, { userId: string; questionId: string; wrong: number }>();
  for (const a of attempts) {
    let map: Record<string, number | null>;
    try {
      map = JSON.parse(a.answers) as Record<string, number | null>;
    } catch {
      continue;
    }
    if (Array.isArray(map)) continue; // very old format without question ids
    for (const [qid, choice] of Object.entries(map)) {
      const right = answerOf.get(qid);
      if (right === undefined || choice === right) continue;
      const k = `${a.userId}:${qid}`;
      const m = missed.get(k) ?? { userId: a.userId, questionId: qid, wrong: 0 };
      m.wrong++;
      missed.set(k, m);
    }
  }
  const rows = [...missed.values()].map((m) => ({ userId: m.userId, questionId: m.questionId, wrongCount: m.wrong }));
  const r = await db.reviewItem.createMany({ data: rows, skipDuplicates: true });
  console.log(`attempts: ${attempts.length} · missed questions found: ${rows.length} · added: ${r.count}`);
}

main().finally(() => void db.$disconnect());
