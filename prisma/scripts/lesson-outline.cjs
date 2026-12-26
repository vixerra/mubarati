// Lists each distinct lesson title with its section headings and how many specialties carry it.
const { PrismaClient } = require("../../generated/prisma");
const db = new PrismaClient();
db.lesson.findMany({ select: { title: true, content: true, category: { select: { ministry: { select: { slug: true } } } } } })
  .then((ls) => {
    const m = new Map();
    for (const l of ls) { const e = m.get(l.title) ?? { n: 0, mins: new Set(), heads: l.content.split("\n").filter((x) => x.trim().startsWith("#")).map((x) => x.trim()) }; e.n++; e.mins.add(l.category.ministry.slug); m.set(l.title, e); }
    for (const [t, e] of m) console.log(`${e.n}x [${[...e.mins].join(",")}] ${t}\n   ${e.heads.join(" | ")}`);
  })
  .finally(() => db.$disconnect());
