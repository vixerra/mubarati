/** One-off: fill grade pay and ministry benefits where they are still empty (admin edits are kept). */
import { PrismaClient } from "../../generated/prisma";
import { GRADE_PAY, ministryBenefits } from "../pay";

const db = new PrismaClient();
async function main() {
  for (const g of await db.grade.findMany()) {
    const p = GRADE_PAY[g.slug];
    if (p && !g.salaryMin && !g.salaryNote) await db.grade.update({ where: { id: g.id }, data: p });
  }
  for (const m of await db.ministry.findMany()) {
    if (!m.benefits) await db.ministry.update({ where: { id: m.id }, data: { benefits: ministryBenefits(m.slug) } });
  }
  const gs = await db.grade.findMany({ orderBy: { order: "asc" } });
  console.log(gs.map((g) => `${g.slug}: ${g.salaryMin}-${g.salaryMax}`).join(" | "));
  console.log((await db.ministry.findMany({ select: { slug: true, benefits: true } })).map((m) => `${m.slug}: ${m.benefits.split("\n").length} lines`).join(" | "));
}
main().finally(() => void db.$disconnect());
