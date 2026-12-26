import { PrismaClient } from "../../generated/prisma";
const db = new PrismaClient();
const exams = await db.exam.findMany({ select: { title: true, lang: true, _count: { select: { questions: true } } } });
const m = new Map<string, { n: number; copies: number; lang: string }>();
for (const e of exams) { const x = m.get(e.title) ?? { n: e._count.questions, copies: 0, lang: e.lang }; x.copies++; m.set(e.title, x); }
for (const [t, x] of [...m].sort((a, b) => b[1].copies - a[1].copies)) console.log(`${x.copies}x\t${x.n}q\t${x.lang}\t${t}`);
await db.$disconnect();
