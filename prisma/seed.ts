import { extendBanks } from "./extend-banks";
import { seedConcours } from "./concours";
import { addDiagrams } from "./diagrams";
import { readFileSync } from "node:fs";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../generated/prisma";

import { GRADES, MINISTRIES, type ExamDef, type LessonDef } from "./content";
import { GRADE_PAY, ministryBenefits } from "./pay";
import { EXTRA_LESSONS } from "./lessons";
import { EXTRA_CONTENT } from "./extra-content";

const db = new PrismaClient();

type Bank = {
  slug: string;
  exams: { title: string; lang: "ar" | "fr"; durationMin: number; questions: { text: string; options: string[]; answer: number; explanation: string }[] }[];
  lessons: { title: string; lang: "ar" | "fr"; content: string }[];
}[];

async function main() {
  const bank = JSON.parse(readFileSync(new URL("./seed-data.json", import.meta.url), "utf8")) as Bank;
  const fromBank = <K extends "exams" | "lessons">(kind: K, key: string) => {
    const [slug, i] = key.split("-");
    const item = bank.find((b) => b.slug === slug)?.[kind][Number(i)];
    if (!item) throw new Error(`Unknown ${kind} key ${key}`);
    return item as Bank[number][K][number];
  };

  // Admin account (credentials come from .env)
  const email = process.env.ADMIN_EMAIL ?? "admin@mubarati.local";
  const password = process.env.ADMIN_PASSWORD ?? "change-me-now";
  await db.user.upsert({
    where: { email },
    update: { role: "ADMIN" },
    create: { email, name: "المدير", role: "ADMIN", passwordHash: await bcrypt.hash(password, 10) },
  });

  if ((await db.plan.count()) === 0) {
    await db.plan.createMany({
      data: [
        { name: "اشتراك شهري", priceMad: 49, durationDays: 30, order: 1, features: "كل الوزارات وكل الشعب\nكل الامتحانات والملخصات\nالتصحيح الفوري والوضع المؤقت\nتتبع التقدم" },
        { name: "اشتراك سنوي", priceMad: 199, durationDays: 365, order: 2, highlighted: true, features: "كل مزايا الاشتراك الشهري\n12 شهرا من الوصول\nالامتحانات الجديدة فور إضافتها\nتوفير 389 درهما مقارنة بالشهري" },
      ],
    });
  }

  const gradeIds: Record<string, string> = {};
  for (const [gi, g] of GRADES.entries()) {
    const row = await db.grade.upsert({ where: { slug: g.slug }, update: {}, create: { ...g, ...GRADE_PAY[g.slug], order: gi } });
    gradeIds[g.slug] = row.id;
  }

  // Ministries → specialties → exams/lessons. Additive: existing rows are kept (admin edits are
  // never overwritten); missing specialties are created and missing exams/lessons (by title) appended.
  let newCats = 0, newExams = 0, newLessons = 0;
  const qCreate = (e: ExamDef) => ({ create: e.questions.map((q, k) => ({ text: q.text, options: JSON.stringify(q.options), answer: q.answer, explanation: q.explanation, order: k })) });
  for (const [mi, m] of MINISTRIES.entries()) {
    const ministry =
      (await db.ministry.findUnique({ where: { slug: m.slug } })) ??
      (await db.ministry.create({ data: { slug: m.slug, name: m.name, shortName: m.shortName, icon: m.icon, description: m.description, posts: m.posts, benefits: ministryBenefits(m.slug), order: mi } }));
    for (const [fi, f] of m.filieres.entries()) {
      const exams = f.exams.map((e) => (typeof e === "string" ? fromBank("exams", e) : e) as ExamDef);
      const lessons = f.lessons.map((l) => (typeof l === "string" ? fromBank("lessons", l) : l) as LessonDef);
      const existing = await db.category.findUnique({
        where: { slug: f.slug },
        include: { exams: { select: { title: true, order: true } }, lessons: { select: { title: true, order: true } } },
      });
      if (!existing) {
        await db.category.create({
          data: {
            slug: f.slug, name: f.name, targets: f.targets, icon: f.icon, description: f.description, order: fi,
            ministryId: ministry.id, gradeId: gradeIds[f.grade]!,
            exams: { create: exams.map((e, i) => ({ title: e.title, lang: e.lang, durationMin: e.durationMin, isCommon: e.common ?? false, isFree: i === 0, order: i, questions: qCreate(e) })) },
            lessons: { create: lessons.map((l, i) => ({ title: l.title, lang: l.lang, content: l.content, isFree: i === 0, order: i })) },
          },
        });
        newCats++;
        continue;
      }
      // A specialty newly linked to an official notice gets its notice text and up-to-date wording
      if (f.targets && !existing.targets) {
        await db.category.update({ where: { id: existing.id }, data: { name: f.name, description: f.description, icon: f.icon, targets: f.targets } });
      }
      let eo = Math.max(-1, ...existing.exams.map((x) => x.order)) + 1;
      for (const e of exams) {
        if (existing.exams.some((x) => x.title === e.title)) continue;
        await db.exam.create({ data: { title: e.title, lang: e.lang, durationMin: e.durationMin, isCommon: e.common ?? false, order: eo++, categoryId: existing.id, questions: qCreate(e) } });
        newExams++;
      }
      let lo = Math.max(-1, ...existing.lessons.map((x) => x.order)) + 1;
      for (const l of lessons) {
        if (existing.lessons.some((x) => x.title === l.title)) continue;
        await db.lesson.create({ data: { title: l.title, lang: l.lang, content: l.content, order: lo++, categoryId: existing.id } });
        newLessons++;
      }
    }
  }
  console.log(`Specialties +${newCats}, exams +${newExams}, lessons +${newLessons}`);
  // Revision lessons: added to existing filières, skipped if the same title is already there
  let added = 0;
  for (const [slug, list] of Object.entries(EXTRA_LESSONS)) {
    const cat = await db.category.findUnique({ where: { slug }, include: { lessons: { select: { title: true, order: true } } } });
    if (!cat) continue;
    let order = Math.max(-1, ...cat.lessons.map((l) => l.order)) + 1;
    for (const l of list) {
      if (cat.lessons.some((x) => x.title === l.title)) continue;
      await db.lesson.create({ data: { title: l.title, lang: l.lang, content: l.content, isFree: l.isFree ?? false, order: order++, categoryId: cat.id } });
      added++;
    }
  }
  // Extra courses and question banks for existing specialties (IT, management, finance)
  let extraExams = 0, extraLessons = 0;
  for (const [slug, pack] of Object.entries(EXTRA_CONTENT)) {
    const cat = await db.category.findUnique({ where: { slug }, include: { exams: { select: { title: true, order: true } }, lessons: { select: { title: true, order: true } } } });
    if (!cat) { console.warn(`Extra content: unknown specialty ${slug}`); continue; }
    let eo = Math.max(-1, ...cat.exams.map((x) => x.order)) + 1;
    for (const e of pack.exams) {
      if (cat.exams.some((x) => x.title === e.title)) continue;
      await db.exam.create({ data: { title: e.title, lang: e.lang, durationMin: e.durationMin, isCommon: e.common ?? false, order: eo++, categoryId: cat.id, questions: qCreate(e) } });
      extraExams++;
    }
    let lo = Math.max(-1, ...cat.lessons.map((x) => x.order)) + 1;
    for (const l of pack.lessons) {
      if (cat.lessons.some((x) => x.title === l.title)) continue;
      await db.lesson.create({ data: { title: l.title, lang: l.lang, content: l.content, order: lo++, categoryId: cat.id } });
      extraLessons++;
    }
  }
  console.log(`Extra content: exams +${extraExams}, lessons +${extraLessons}`);
  const banks = await extendBanks(db);
  console.log(`Question banks: +${banks.added} questions`);
  await addDiagrams(db);
  console.log(`Concours +${await seedConcours(db)}`);
  console.log(`Seed done. Admin: ${email}. New lessons: ${added}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => void db.$disconnect());
