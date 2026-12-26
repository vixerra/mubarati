/** One-off: put the exams/lessons modelled on the 2010/2014 papers at the top of their specialty. */
import { PrismaClient } from "../../generated/prisma";
import { finComptaGenerale, finCultureEco, finDevInfo, finEcoGestion, finFiscalite, lessonFinCompta } from "../exams-fin-tech3";

const db = new PrismaClient();
const TOP: Record<string, { exams: string[]; lessons: string[] }> = {
  "fin-tech3-compta": { exams: [finComptaGenerale, finFiscalite, finEcoGestion, finCultureEco].map((e) => e.title), lessons: [lessonFinCompta.title] },
  "fin-tech3-info": { exams: [finDevInfo, finCultureEco].map((e) => e.title), lessons: [] },
};

async function reorder<T extends { id: string; title: string }>(rows: T[], top: string[], save: (id: string, order: number) => Promise<unknown>) {
  const first = top.map((t) => rows.find((r) => r.title === t)).filter((r): r is T => !!r);
  const rest = rows.filter((r) => !first.includes(r));
  for (const [i, r] of [...first, ...rest].entries()) await save(r.id, i);
  return [...first, ...rest].map((r) => r.title);
}

async function main() {
  for (const [slug, top] of Object.entries(TOP)) {
    const cat = await db.category.findUnique({
      where: { slug },
      include: { exams: { orderBy: { order: "asc" } }, lessons: { orderBy: { order: "asc" } } },
    });
    if (!cat) continue;
    const e = await reorder(cat.exams, top.exams, (id, order) => db.exam.update({ where: { id }, data: { order } }));
    const l = await reorder(cat.lessons, top.lessons, (id, order) => db.lesson.update({ where: { id }, data: { order } }));
    console.log(slug, "\n  exams:", e.join(" | "), "\n  lessons:", l.join(" | "));
  }
}
main().finally(() => void db.$disconnect());
