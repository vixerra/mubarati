/** One-off: align the existing Finance software-engineering specialty with the 2026 notice. */
import { PrismaClient } from "../../generated/prisma";
import { MINISTRIES } from "../content";
import { finIngDev } from "../exams-fin-ing";

const db = new PrismaClient();

async function main() {
  const def = MINISTRIES.flatMap((m) => m.filieres).find((f) => f.slug === "fin-ing-info");
  if (!def) throw new Error("fin-ing-info not in content");
  const cat = await db.category.update({
    where: { slug: "fin-ing-info" },
    data: { name: def.name, description: def.description, targets: def.targets },
    include: { exams: { orderBy: { order: "asc" } } },
  });
  const first = cat.exams.find((e) => e.title === finIngDev.title);
  const rows = first ? [first, ...cat.exams.filter((e) => e !== first)] : cat.exams;
  for (const [i, e] of rows.entries()) await db.exam.update({ where: { id: e.id }, data: { order: i } });
  console.log(cat.name, "|", cat.targets, "\n ", rows.map((e) => e.title).join(" | "));
}
main().finally(() => void db.$disconnect());
