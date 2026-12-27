/**
 * Appends the extra question banks to every exam whose title matches, skipping questions
 * already present (same text). Safe to run again: it only ever adds what is missing.
 */
import type { PrismaClient } from "../generated/prisma";
import { BANK_AR } from "./bank-ar";
import { BANK_FR } from "./bank-fr";
import { BANK_ING } from "./bank-ing";
import type { Q } from "./content";

export const BANKS: Record<string, Q[]> = { ...BANK_AR, ...BANK_FR, ...BANK_ING };

export async function extendBanks(db: PrismaClient) {
  const exams = await db.exam.findMany({
    where: { title: { in: Object.keys(BANKS) } },
    select: { id: true, title: true, questions: { select: { text: true, order: true } } },
  });
  let added = 0;
  for (const e of exams) {
    const have = new Set(e.questions.map((q) => q.text.trim()));
    let order = Math.max(-1, ...e.questions.map((q) => q.order)) + 1;
    const fresh = BANKS[e.title]!.filter((q) => !have.has(q.text.trim()));
    for (const q of fresh) {
      if (q.answer < 0 || q.answer >= q.options.length) throw new Error(`Bad answer index: ${q.text}`);
    }
    if (!fresh.length) continue;
    await db.question.createMany({
      data: fresh.map((q) => ({ examId: e.id, text: q.text, options: JSON.stringify(q.options), answer: q.answer, explanation: q.explanation, order: order++ })),
    });
    added += fresh.length;
  }
  return { exams: exams.length, added };
}
