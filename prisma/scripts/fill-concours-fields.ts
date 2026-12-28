/**
 * Fills the diploma levels and fields of study of concours imported from emploi-public.ma
 * that were left empty, from the notice's grade and specialty. Only empty values are written.
 *   npx tsx prisma/scripts/fill-concours-fields.ts
 */
import { PrismaClient } from "../../generated/prisma";
import { guessFields, guessLevels } from "../../src/lib/concours";

const db = new PrismaClient();
const list = await db.concours.findMany({
  where: { OR: [{ fields: "" }, { levels: "" }], announcement: { isNot: null } },
  select: { id: true, slug: true, title: true, levels: true, fields: true, diplomas: true, announcement: { select: { grade: true, specialty: true } } },
});
for (const c of list) {
  const a = c.announcement!;
  const fields = c.fields || guessFields(a.specialty || c.diplomas).join(",");
  const levels = c.levels || guessLevels(`${a.grade} ${c.title}`).join(",");
  if (fields === c.fields && levels === c.levels) { console.log(`${c.slug}: nothing guessed`); continue; }
  await db.concours.update({ where: { id: c.id }, data: { fields, levels } });
  console.log(`${c.slug}: levels=${levels || "-"} fields=${fields || "-"}`);
}
await db.$disconnect();
