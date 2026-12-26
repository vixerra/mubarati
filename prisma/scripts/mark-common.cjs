// One-off: flags the existing general tests as common (same titles as the seed's `common: true` exams).
const { PrismaClient } = require("../../generated/prisma");
const db = new PrismaClient();
const titles = ["الاختبار العام: الثقافة العامة والتنظيم الإداري", "الثقافة الاقتصادية والمالية العامة (اختبار مشترك)"];
db.exam.updateMany({ where: { title: { in: titles } }, data: { isCommon: true } })
  .then((r) => console.log(`Exams flagged as common: ${r.count}`))
  .finally(() => db.$disconnect());
