// Saves every lesson (id, title, content) to a JSON file before a bulk content change.
const fs = require("node:fs");
const { PrismaClient } = require("../../generated/prisma");
const db = new PrismaClient();
const out = process.argv[2] ?? `lessons-backup-${Date.now()}.json`;
db.lesson.findMany({ select: { id: true, title: true, content: true, categoryId: true } })
  .then((ls) => { fs.writeFileSync(out, JSON.stringify(ls, null, 1)); console.log(`${ls.length} lessons saved to ${out}`); })
  .finally(() => db.$disconnect());
