/** One-off: put the real 2026 papers at the top of the specialties that use them. */
import { PrismaClient } from "../../generated/prisma";
import { realChuCompta, realFinT3Compta, realFinT3Info, realFinT3Reseaux } from "../exams-real-2026";

const db = new PrismaClient();
const TOP: Record<string, string[]> = {
  "fin-tech3-compta": [realFinT3Compta.title, realChuCompta.title],
  "fin-tech3-info": [realFinT3Info.title],
  "fin-tech3-res": [realFinT3Reseaux.title],
  "sante-adm3": [realChuCompta.title],
};

async function main() {
  for (const [slug, titles] of Object.entries(TOP)) {
    const cat = await db.category.findUnique({ where: { slug }, include: { exams: { orderBy: { order: "asc" } } } });
    if (!cat) continue;
    const first = titles.map((t) => cat.exams.find((e) => e.title === t)).filter((e): e is NonNullable<typeof e> => !!e);
    const rows = [...first, ...cat.exams.filter((e) => !first.includes(e))];
    for (const [i, e] of rows.entries()) await db.exam.update({ where: { id: e.id }, data: { order: i, isFree: i === 0 ? e.isFree : e.isFree } });
    console.log(slug, "→", rows.slice(0, 3).map((e) => e.title).join(" | "));
  }
}
main().finally(() => void db.$disconnect());
