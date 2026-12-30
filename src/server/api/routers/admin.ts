import { randomInt } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { Prisma, type PrismaClient } from "../../../../generated/prisma";

import { parseOptions } from "~/server/access";
import { conversionReport } from "~/server/conversion";
import { getPaymentSettings, paymentSettingsSchema, savePaymentSettings } from "~/server/payments";
import { AlreadyReviewed, approvePayment, NotFound, rejectPayment } from "~/server/payment-review";
import { linkTelegram, telegramStatus } from "~/server/telegram";
import { adminProcedure, createTRPCRouter } from "~/server/api/trpc";

const DAY = 86_400_000;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
const newCode = () => {
  const part = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `MB-${part()}-${part()}`;
};
const dayKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const lastDays = (n: number) =>
  Array.from({ length: n }, (_, i) => dayKey(new Date(Date.now() - (n - 1 - i) * DAY)));

const lang = z.enum(["ar", "fr", "en"]);

/** Turns the shared review errors into tRPC errors. */
async function review<T>(run: () => Promise<T>) {
  try {
    return await run();
  } catch (e) {
    if (e instanceof NotFound) throw new TRPCError({ code: "NOT_FOUND" });
    if (e instanceof AlreadyReviewed) throw new TRPCError({ code: "CONFLICT", message: e.message });
    throw e;
  }
}

type QStat = { answered: number; skipped: number; byOption: number[] };
/** Answer counts per question, from exam attempts and submitted mock exams (answers are stored as JSON maps). */
async function questionStats(db: PrismaClient, only?: string[]) {
  if (only && !only.length) return new Map<string, QStat>();
  const filter = only ? Prisma.sql`WHERE e.key IN (${Prisma.join(only)})` : Prisma.empty;
  const rows = await db.$queryRaw<{ qid: string; choice: string | null; n: number }[]>`
    SELECT e.key AS qid, e.value AS choice, count(*)::int AS n
    FROM (
      SELECT j FROM (
        SELECT answers::jsonb AS j FROM "Attempt" WHERE answers LIKE '{%'
        UNION ALL SELECT answers::jsonb FROM "MockAttempt" WHERE "submittedAt" IS NOT NULL AND answers LIKE '{%'
      ) x WHERE jsonb_typeof(j) = 'object'
    ) a,
         jsonb_each_text(a.j) e
    ${filter}
    GROUP BY 1, 2`;
  const m = new Map<string, QStat>();
  for (const r of rows) {
    const s = m.get(r.qid) ?? { answered: 0, skipped: 0, byOption: [] };
    const k = r.choice == null || r.choice === "" ? -1 : Number(r.choice);
    if (k < 0 || !Number.isInteger(k)) s.skipped += r.n;
    else { s.answered += r.n; s.byOption[k] = (s.byOption[k] ?? 0) + r.n; }
    m.set(r.qid, s);
  }
  for (const s of m.values()) for (let i = 0; i < s.byOption.length; i++) s.byOption[i] ??= 0;
  return m;
}
/** How many questions share the same text and options (the same bank question copied into several specialties). */
async function copyCounts(db: PrismaClient, qs: { id: string; text: string; options: string }[]) {
  const out = new Map<string, number>();
  if (!qs.length) return out;
  const texts = [...new Set(qs.map((q) => q.text))];
  const g = await db.question.groupBy({ by: ["text", "options"], where: { text: { in: texts } }, _count: true });
  const key = (t: string, o: string) => `${t}\u0000${o}`;
  const n = new Map(g.map((x) => [key(x.text, x.options), x._count]));
  for (const q of qs) out.set(q.id, n.get(key(q.text, q.options)) ?? 1);
  return out;
}

export const adminRouter = createTRPCRouter({
  // ───────────── Overview ─────────────
  stats: adminProcedure.query(async ({ ctx }) => {
    const now = new Date();
    const since14 = new Date(now.getTime() - 13 * DAY);
    since14.setHours(0, 0, 0, 0);
    const [users, activeSubs, attempts, attempts7, unusedCodes, usedCodes, newUsers, recentAttempts, topExams, recentUsers, recentRedeems] =
      await Promise.all([
        ctx.db.user.count({ where: { role: "STUDENT" } }),
        ctx.db.subscription.findMany({
          where: { revoked: false, startsAt: { lte: now }, endsAt: { gt: now } },
          select: { userId: true },
          distinct: ["userId"],
        }),
        ctx.db.attempt.count(),
        ctx.db.attempt.count({ where: { createdAt: { gte: new Date(now.getTime() - 7 * DAY) } } }),
        ctx.db.activationCode.count({ where: { usedAt: null } }),
        ctx.db.activationCode.findMany({ where: { usedAt: { not: null } }, select: { plan: { select: { priceMad: true } }, usedAt: true } }),
        ctx.db.user.findMany({ where: { createdAt: { gte: since14 } }, select: { createdAt: true } }),
        ctx.db.attempt.findMany({ where: { createdAt: { gte: since14 } }, select: { createdAt: true } }),
        ctx.db.attempt.groupBy({ by: ["examId"], _count: { _all: true }, _avg: { score: true }, orderBy: { _count: { examId: "desc" } }, take: 5 }),
        ctx.db.user.findMany({ orderBy: { createdAt: "desc" }, take: 5, select: { id: true, name: true, email: true, createdAt: true } }),
        ctx.db.activationCode.findMany({ where: { usedAt: { not: null } }, orderBy: { usedAt: "desc" }, take: 5, include: { plan: true, usedBy: { select: { name: true, email: true } } } }),
      ]);
    const exams = await ctx.db.exam.findMany({
      where: { id: { in: topExams.map((t) => t.examId) } },
      select: { id: true, title: true, category: { select: { name: true, ministry: { select: { shortName: true } } } } },
    });
    const days = lastDays(14);
    const count = (rows: { createdAt: Date }[]) =>
      days.map((d) => ({ day: d, n: rows.filter((r) => dayKey(r.createdAt) === d).length }));
    const month = new Date(now.getFullYear(), now.getMonth(), 1);
    return {
      users,
      activeSubscribers: activeSubs.length,
      attempts,
      attempts7,
      unusedCodes,
      revenue: usedCodes.reduce((s, c) => s + c.plan.priceMad, 0),
      revenueMonth: usedCodes.filter((c) => c.usedAt && c.usedAt >= month).reduce((s, c) => s + c.plan.priceMad, 0),
      signupsByDay: count(newUsers),
      attemptsByDay: count(recentAttempts),
      topExams: topExams.map((t) => {
        const e = exams.find((x) => x.id === t.examId);
        return { id: t.examId, title: e?.title ?? "—", category: e ? `${e.category.ministry.shortName} · ${e.category.name}` : "", attempts: t._count._all, avg: Math.round((t._avg.score ?? 0) * 10) / 10 };
      }),
      recentUsers,
      recentRedeems: recentRedeems.map((r) => ({ id: r.id, code: r.code, plan: r.plan.name, price: r.plan.priceMad, at: r.usedAt, user: r.usedBy?.name ?? r.usedBy?.email ?? "—" })),
    };
  }),

  // ───────────── Ministries ─────────────
  ministries: adminProcedure.query(({ ctx }) =>
    ctx.db.ministry.findMany({ orderBy: { order: "asc" }, include: { _count: { select: { filieres: true } } } }),
  ),
  saveMinistry: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        slug: z.string().trim().min(2).max(40).regex(/^[a-z0-9-]+$/, "حروف لاتينية صغيرة وأرقام و-"),
        name: z.string().trim().min(2),
        shortName: z.string().trim().default(""),
        description: z.string().trim().default(""),
        posts: z.string().trim().default(""),
        benefits: z.string().trim().max(4000).default(""),
        icon: z.string().default("landmark"),
        logo: z.string().max(600_000).refine((v) => v === "" || /^(data:image\/(png|jpeg|webp|svg\+xml);base64,|\/|https:\/\/)/.test(v), "صيغة الشعار غير مقبولة").default(""),
        order: z.number().int().default(0),
        published: z.boolean().default(true),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const clash = await ctx.db.ministry.findFirst({ where: { slug: data.slug, NOT: id ? { id } : undefined } });
      if (clash) throw new TRPCError({ code: "CONFLICT", message: "المعرّف مستعمل" });
      return id ? ctx.db.ministry.update({ where: { id }, data }) : ctx.db.ministry.create({ data });
    }),
  deleteMinistry: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.ministry.delete({ where: { id: input } })),

  // ───────────── Grades ─────────────
  grades: adminProcedure.query(({ ctx }) =>
    ctx.db.grade.findMany({ orderBy: { order: "asc" }, include: { _count: { select: { specialties: true } } } }),
  ),
  saveGrade: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        slug: z.string().trim().min(2).max(40).regex(/^[a-z0-9-]+$/, "حروف لاتينية صغيرة وأرقام و-"),
        name: z.string().trim().min(2),
        shortName: z.string().trim().default(""),
        scale: z.string().trim().default(""),
        diploma: z.string().trim().default(""),
        salaryMin: z.number().int().min(0).max(200_000).default(0),
        salaryMax: z.number().int().min(0).max(200_000).default(0),
        salaryNote: z.string().trim().max(500).default(""),
        description: z.string().trim().default(""),
        icon: z.string().default("book"),
        order: z.number().int().default(0),
        published: z.boolean().default(true),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const clash = await ctx.db.grade.findFirst({ where: { slug: data.slug, NOT: id ? { id } : undefined } });
      if (clash) throw new TRPCError({ code: "CONFLICT", message: "المعرّف مستعمل" });
      return id ? ctx.db.grade.update({ where: { id }, data }) : ctx.db.grade.create({ data });
    }),
  deleteGrade: adminProcedure.input(z.string()).mutation(async ({ ctx, input }) => {
    const n = await ctx.db.category.count({ where: { gradeId: input } });
    if (n) throw new TRPCError({ code: "CONFLICT", message: `لا يمكن الحذف: ${n} تخصصات مرتبطة بهذه الدرجة. انقلها أو احذفها أولا.` });
    return ctx.db.grade.delete({ where: { id: input } });
  }),

  // ───────────── Categories (filières) ─────────────
  categories: adminProcedure.query(({ ctx }) =>
    ctx.db.category.findMany({
      orderBy: [{ ministry: { order: "asc" } }, { grade: { order: "asc" } }, { order: "asc" }],
      include: { ministry: { select: { id: true, name: true, shortName: true } }, grade: { select: { id: true, name: true, shortName: true } }, _count: { select: { exams: true, lessons: true } } },
    }),
  ),
  saveCategory: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        ministryId: z.string().min(1),
        gradeId: z.string().min(1),
        slug: z.string().trim().min(2).max(40).regex(/^[a-z0-9-]+$/, "حروف لاتينية صغيرة وأرقام و-"),
        name: z.string().trim().min(2),
        description: z.string().trim().default(""),
        targets: z.string().trim().default(""),
        salaryNote: z.string().trim().max(500).default(""),
        icon: z.string().default("book"),
        order: z.number().int().default(0),
        published: z.boolean().default(true),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const clash = await ctx.db.category.findFirst({ where: { slug: data.slug, NOT: id ? { id } : undefined } });
      if (clash) throw new TRPCError({ code: "CONFLICT", message: "المعرّف مستعمل" });
      return id ? ctx.db.category.update({ where: { id }, data }) : ctx.db.category.create({ data });
    }),
  deleteCategory: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.category.delete({ where: { id: input } })),

  // ───────────── Exams ─────────────
  exams: adminProcedure
    .input(z.object({ ministryId: z.string().optional(), categoryId: z.string().optional(), q: z.string().optional() }))
    .query(async ({ ctx, input }) => {
      const rows = await ctx.db.exam.findMany({
        where: { categoryId: input.categoryId || undefined, category: input.ministryId ? { ministryId: input.ministryId } : undefined, title: input.q ? { contains: input.q, mode: "insensitive" as const } : undefined },
        orderBy: [{ category: { ministry: { order: "asc" } } }, { category: { order: "asc" } }, { order: "asc" }],
        include: { category: { select: { name: true, ministry: { select: { shortName: true } } } }, _count: { select: { questions: true, attempts: true } } },
      });
      const avgs = await ctx.db.attempt.groupBy({ by: ["examId"], _avg: { score: true }, where: { examId: { in: rows.map((r) => r.id) } } });
      return rows.map((r) => ({ ...r, avg: avgs.find((a) => a.examId === r.id)?._avg.score ?? null }));
    }),
  exam: adminProcedure.input(z.string()).query(async ({ ctx, input }) => {
    const e = await ctx.db.exam.findUnique({ where: { id: input }, include: { questions: { orderBy: { order: "asc" } } } });
    if (!e) throw new TRPCError({ code: "NOT_FOUND" });
    return { ...e, questions: e.questions.map((q) => ({ ...q, options: parseOptions(q.options) })) };
  }),
  saveExam: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        categoryId: z.string(),
        title: z.string().trim().min(2),
        description: z.string().default(""),
        lang,
        durationMin: z.number().int().min(1).max(600),
        perAttempt: z.number().int().min(0).max(300).default(0),
        isCommon: z.boolean().default(false),
        isFree: z.boolean(),
        published: z.boolean(),
        order: z.number().int().default(0),
        questions: z
          .array(
            z.object({
              id: z.string().optional(),
              text: z.string().trim().min(1, "نص السؤال فارغ"),
              options: z.array(z.string().trim().min(1, "اختيار فارغ")).min(2).max(6),
              answer: z.number().int().min(0),
              explanation: z.string().default(""),
            }),
          )
          .refine((qs) => qs.every((q) => q.answer < q.options.length), "الإجابة الصحيحة خارج الاختيارات"),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, questions, ...data } = input;
      const qs = questions.map((q, i) => ({ id: q.id, text: q.text, answer: q.answer, explanation: q.explanation, options: JSON.stringify(q.options), order: i }));
      return ctx.db.$transaction(async (tx) => {
        if (!id) return tx.exam.create({ data: { ...data, questions: { create: qs.map(({ id: _id, ...q }) => q) } } });
        // Update questions in place so their reports, statistics and review history survive an edit
        const existing = new Set((await tx.question.findMany({ where: { examId: id }, select: { id: true } })).map((q) => q.id));
        const kept = new Set(qs.filter((q) => q.id && existing.has(q.id)).map((q) => q.id!));
        await tx.question.deleteMany({ where: { examId: id, id: { notIn: [...kept] } } });
        for (const { id: qid, ...q } of qs) {
          if (qid && kept.has(qid)) await tx.question.update({ where: { id: qid }, data: q });
          else await tx.question.create({ data: { ...q, examId: id } });
        }
        return tx.exam.update({ where: { id }, data });
      }, { timeout: 60_000 });
    }),
  togglePublishExam: adminProcedure.input(z.object({ id: z.string(), published: z.boolean() })).mutation(({ ctx, input }) =>
    ctx.db.exam.update({ where: { id: input.id }, data: { published: input.published } }),
  ),
  deleteExam: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.exam.delete({ where: { id: input } })),

  // ───────────── Question quality ─────────────
  questionReports: adminProcedure.input(z.object({ status: z.enum(["OPEN", "FIXED", "DISMISSED"]).default("OPEN") })).query(async ({ ctx, input }) => {
    const rows = await ctx.db.questionReport.findMany({
      where: { status: input.status },
      orderBy: { createdAt: input.status === "OPEN" ? "asc" : "desc" },
      take: 200,
      include: {
        user: { select: { name: true, email: true } },
        question: { include: { exam: { select: { id: true, title: true, category: { select: { name: true, ministry: { select: { shortName: true } } } } } } } },
      },
    });
    const stats = await questionStats(ctx.db, rows.map((r) => r.questionId));
    const copies = await copyCounts(ctx.db, rows.map((r) => r.question));
    return rows.map((r) => ({
      id: r.id, reason: r.reason, message: r.message, status: r.status, createdAt: r.createdAt, resolvedAt: r.resolvedAt,
      user: r.user?.name ?? r.user?.email ?? "—",
      question: { ...r.question, options: parseOptions(r.question.options), stats: stats.get(r.questionId) ?? null, copies: copies.get(r.questionId) ?? 1 },
    }));
  }),
  reportCounts: adminProcedure.query(async ({ ctx }) => {
    const g = await ctx.db.questionReport.groupBy({ by: ["status"], _count: true });
    return Object.fromEntries(g.map((x) => [x.status, x._count])) as Record<string, number>;
  }),
  /** Questions whose answers look suspicious: few right answers, or a wrong option chosen more than the right one. */
  suspectQuestions: adminProcedure.input(z.object({ minAnswers: z.number().int().min(3).max(500).default(10) })).query(async ({ ctx, input }) => {
    const all = await questionStats(ctx.db);
    const ids = [...all.entries()].filter(([, s]) => s.answered >= input.minAnswers).map(([id]) => id);
    const qs = await ctx.db.question.findMany({
      where: { id: { in: ids } },
      include: { exam: { select: { id: true, title: true, category: { select: { name: true, ministry: { select: { shortName: true } } } } } }, _count: { select: { reports: { where: { status: "OPEN" } } } } },
    });
    const out = qs.map((q) => {
      const s = all.get(q.id)!;
      const options = parseOptions(q.options);
      const right = s.byOption[q.answer] ?? 0;
      let topWrong = -1;
      s.byOption.forEach((n, k) => { if (k !== q.answer && n > (s.byOption[topWrong] ?? -1)) topWrong = k; });
      const rate = s.answered ? right / s.answered : 0;
      const wrongBeatsRight = topWrong >= 0 && (s.byOption[topWrong] ?? 0) > right;
      return { ...q, rawOptions: q.options, options, stats: s, rate, topWrong, wrongBeatsRight, openReports: q._count.reports };
    }).filter((q) => q.rate < 0.3 || q.wrongBeatsRight || q.openReports > 0)
      .sort((a, b) => Number(b.wrongBeatsRight) - Number(a.wrongBeatsRight) || a.rate - b.rate)
      .slice(0, 150);
    const copies = await copyCounts(ctx.db, out.map((q) => ({ id: q.id, text: q.text, options: q.rawOptions })));
    return out.map((q) => ({ ...q, copies: copies.get(q.id) ?? 1 }));
  }),
  /** Fixes one question, and every identical copy in other specialties when asked; closes their open reports. */
  fixQuestion: adminProcedure
    .input(z.object({
      id: z.string(),
      text: z.string().trim().min(1),
      options: z.array(z.string().trim().min(1)).min(2).max(6),
      answer: z.number().int().min(0),
      explanation: z.string().default(""),
      allCopies: z.boolean().default(true),
    }).refine((q) => q.answer < q.options.length, "الإجابة الصحيحة خارج الاختيارات"))
    .mutation(async ({ ctx, input }) => {
      const q = await ctx.db.question.findUnique({ where: { id: input.id } });
      if (!q) throw new TRPCError({ code: "NOT_FOUND" });
      const ids = input.allCopies
        ? (await ctx.db.question.findMany({ where: { text: q.text, options: q.options }, select: { id: true } })).map((x) => x.id)
        : [q.id];
      const data = { text: input.text, options: JSON.stringify(input.options), answer: input.answer, explanation: input.explanation };
      await ctx.db.$transaction([
        ctx.db.question.updateMany({ where: { id: { in: ids } }, data }),
        ctx.db.questionReport.updateMany({ where: { questionId: { in: ids }, status: "OPEN" }, data: { status: "FIXED", resolvedAt: new Date() } }),
      ]);
      return { updated: ids.length };
    }),
  resolveReport: adminProcedure.input(z.object({ id: z.string(), status: z.enum(["FIXED", "DISMISSED", "OPEN"]) })).mutation(({ ctx, input }) =>
    ctx.db.questionReport.update({ where: { id: input.id }, data: { status: input.status, resolvedAt: input.status === "OPEN" ? null : new Date() } }),
  ),

  // ───────────── Lessons ─────────────
  lessons: adminProcedure.input(z.object({ categoryId: z.string().optional() })).query(({ ctx, input }) =>
    ctx.db.lesson.findMany({
      where: { categoryId: input.categoryId || undefined },
      orderBy: [{ category: { ministry: { order: "asc" } } }, { category: { order: "asc" } }, { order: "asc" }],
      include: { category: { select: { name: true, ministry: { select: { shortName: true } } } } },
    }),
  ),
  lesson: adminProcedure.input(z.string()).query(async ({ ctx, input }) => {
    const l = await ctx.db.lesson.findUnique({ where: { id: input } });
    if (!l) throw new TRPCError({ code: "NOT_FOUND" });
    return l;
  }),
  saveLesson: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        categoryId: z.string(),
        title: z.string().trim().min(2),
        lang,
        content: z.string().trim().min(1),
        isFree: z.boolean(),
        published: z.boolean(),
        order: z.number().int().default(0),
      }),
    )
    .mutation(({ ctx, input }) => {
      const { id, ...data } = input;
      return id ? ctx.db.lesson.update({ where: { id }, data }) : ctx.db.lesson.create({ data });
    }),
  deleteLesson: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.lesson.delete({ where: { id: input } })),

  // ───────────── Users ─────────────
  users: adminProcedure
    .input(z.object({ q: z.string().optional(), filter: z.enum(["all", "subscribed", "free", "admins", "banned"]).default("all"), page: z.number().int().min(1).default(1) }))
    .query(async ({ ctx, input }) => {
      const now = new Date();
      const activeSub = { some: { revoked: false, startsAt: { lte: now }, endsAt: { gt: now } } };
      const where = {
        AND: [
          input.q ? { OR: [{ email: { contains: input.q, mode: "insensitive" as const } }, { name: { contains: input.q, mode: "insensitive" as const } }, { phone: { contains: input.q } }] } : {},
          input.filter === "subscribed" ? { subscriptions: activeSub } : {},
          input.filter === "free" ? { subscriptions: { none: activeSub.some }, role: "STUDENT" } : {},
          input.filter === "admins" ? { role: "ADMIN" } : {},
          input.filter === "banned" ? { banned: true } : {},
        ],
      };
      const size = 20;
      const [total, rows] = await Promise.all([
        ctx.db.user.count({ where }),
        ctx.db.user.findMany({
          where,
          orderBy: { createdAt: "desc" },
          skip: (input.page - 1) * size,
          take: size,
          select: {
            id: true, name: true, email: true, phone: true, role: true, banned: true, createdAt: true, lastSeenAt: true,
            _count: { select: { attempts: true } },
            subscriptions: { where: { revoked: false, endsAt: { gt: now } }, orderBy: { endsAt: "desc" }, take: 1, select: { endsAt: true, plan: { select: { name: true } } } },
          },
        }),
      ]);
      return { total, pages: Math.max(1, Math.ceil(total / size)), rows };
    }),
  user: adminProcedure.input(z.string()).query(async ({ ctx, input }) => {
    const u = await ctx.db.user.findUnique({
      where: { id: input },
      select: {
        id: true, name: true, email: true, phone: true, role: true, banned: true, createdAt: true, lastSeenAt: true,
        subscriptions: { orderBy: { createdAt: "desc" }, include: { plan: { select: { name: true } } } },
        attempts: { orderBy: { createdAt: "desc" }, take: 30, include: { exam: { select: { title: true } } } },
      },
    });
    if (!u) throw new TRPCError({ code: "NOT_FOUND" });
    return u;
  }),
  setRole: adminProcedure.input(z.object({ id: z.string(), role: z.enum(["STUDENT", "ADMIN"]) })).mutation(({ ctx, input }) => {
    if (input.id === ctx.session.user.id) throw new TRPCError({ code: "BAD_REQUEST", message: "لا يمكنك تغيير دورك بنفسك" });
    return ctx.db.user.update({ where: { id: input.id }, data: { role: input.role } });
  }),
  setBanned: adminProcedure.input(z.object({ id: z.string(), banned: z.boolean() })).mutation(({ ctx, input }) => {
    if (input.id === ctx.session.user.id) throw new TRPCError({ code: "BAD_REQUEST", message: "لا يمكنك حظر نفسك" });
    return ctx.db.user.update({ where: { id: input.id }, data: { banned: input.banned } });
  }),
  grant: adminProcedure.input(z.object({ userId: z.string(), days: z.number().int().min(1).max(3650), planId: z.string().optional() })).mutation(async ({ ctx, input }) => {
    // Extend only from a live access of the same kind: a concours pass never delays a full subscription (and vice versa)
    const plan = input.planId ? await ctx.db.plan.findUnique({ where: { id: input.planId }, select: { concoursId: true } }) : null;
    const current = await ctx.db.subscription.findFirst({
      where: {
        userId: input.userId, revoked: false, endsAt: { gt: new Date() },
        ...(plan?.concoursId ? { planId: input.planId } : { OR: [{ planId: null }, { plan: { concoursId: null } }] }),
      },
      orderBy: { endsAt: "desc" },
    });
    const startsAt = current?.endsAt ?? new Date();
    return ctx.db.subscription.create({
      data: { userId: input.userId, planId: input.planId, startsAt, endsAt: new Date(startsAt.getTime() + input.days * DAY), source: "ADMIN" },
    });
  }),
  revoke: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.subscription.update({ where: { id: input }, data: { revoked: true } })),

  // ───────────── Plans & codes ─────────────
  plans: adminProcedure.query(({ ctx }) =>
    ctx.db.plan.findMany({ orderBy: [{ concoursId: { sort: "asc", nulls: "first" } }, { order: "asc" }], include: { concours: { select: { id: true, title: true, examDate: true, _count: { select: { specialties: true } } } }, _count: { select: { codes: true, subscriptions: true } } } }),
  ),
  /** Concours a pass can be attached to: not yet past, with their specialties. */
  passConcours: adminProcedure.query(({ ctx }) =>
    ctx.db.concours.findMany({
      where: { OR: [{ examDate: null }, { examDate: { gt: new Date(Date.now() - 30 * 86_400_000) } }] },
      orderBy: [{ examDate: "asc" }, { createdAt: "desc" }],
      select: { id: true, title: true, examDate: true, _count: { select: { specialties: true } } },
    }),
  ),
  savePlan: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        name: z.string().trim().min(2),
        priceMad: z.number().int().min(0),
        durationDays: z.number().int().min(1),
        features: z.string().default(""),
        highlighted: z.boolean(),
        active: z.boolean(),
        order: z.number().int().default(0),
        concoursId: z.string().nullable().default(null),
      }),
    )
    .mutation(({ ctx, input }) => {
      const { id, ...data } = input;
      return id ? ctx.db.plan.update({ where: { id }, data }) : ctx.db.plan.create({ data });
    }),
  codes: adminProcedure
    .input(z.object({ status: z.enum(["all", "unused", "used"]).default("all"), planId: z.string().optional(), q: z.string().optional(), page: z.number().int().min(1).default(1) }))
    .query(async ({ ctx, input }) => {
      const where = {
        planId: input.planId || undefined,
        usedAt: input.status === "unused" ? null : input.status === "used" ? { not: null } : undefined,
        OR: input.q ? [{ code: { contains: input.q.toUpperCase() } }, { note: { contains: input.q, mode: "insensitive" as const } }] : undefined,
      };
      const size = 30;
      const [total, rows] = await Promise.all([
        ctx.db.activationCode.count({ where }),
        ctx.db.activationCode.findMany({
          where,
          orderBy: { createdAt: "desc" },
          skip: (input.page - 1) * size,
          take: size,
          include: { plan: { select: { name: true, priceMad: true } }, usedBy: { select: { id: true, name: true, email: true } } },
        }),
      ]);
      return { total, pages: Math.max(1, Math.ceil(total / size)), rows };
    }),
  generateCodes: adminProcedure
    .input(z.object({ planId: z.string(), count: z.number().int().min(1).max(500), note: z.string().trim().max(120).optional() }))
    .mutation(async ({ ctx, input }) => {
      const codes = new Set<string>();
      while (codes.size < input.count) codes.add(newCode());
      const list = [...codes];
      await ctx.db.activationCode.createMany({ data: list.map((code) => ({ code, planId: input.planId, note: input.note || null })) });
      return list;
    }),
  // ───────────── Conversion funnel ─────────────
  conversion: adminProcedure
    .input(z.object({ days: z.union([z.literal(7), z.literal(30), z.literal(90)]) }))
    .query(({ ctx, input }) => conversionReport(ctx.db, input.days)),

  // ───────────── Bank-transfer payments ─────────────
  paymentSettings: adminProcedure.query(() => getPaymentSettings()),
  savePaymentSettings: adminProcedure.input(paymentSettingsSchema).mutation(async ({ input }) => {
    await savePaymentSettings(input);
    return input;
  }),
  pendingPayments: adminProcedure.query(({ ctx }) => ctx.db.paymentRequest.count({ where: { status: "PENDING" } })),
  payments: adminProcedure
    .input(z.object({ status: z.enum(["PENDING", "APPROVED", "REJECTED"]), page: z.number().int().min(1).default(1) }))
    .query(async ({ ctx, input }) => {
      const size = 20;
      const where = { status: input.status };
      const [total, counts, rows] = await Promise.all([
        ctx.db.paymentRequest.count({ where }),
        ctx.db.paymentRequest.groupBy({ by: ["status"], _count: true }),
        ctx.db.paymentRequest.findMany({
          where,
          orderBy: { createdAt: input.status === "PENDING" ? "asc" : "desc" },
          skip: (input.page - 1) * size,
          take: size,
          select: {
            id: true, status: true, amountMad: true, phone: true, payerName: true, receiptMime: true,
            adminNote: true, createdAt: true, reviewedAt: true,
            user: { select: { id: true, name: true, email: true } },
            plan: { select: { name: true, priceMad: true } },
            code: { select: { code: true, usedAt: true } },
          },
        }),
      ]);
      const count = Object.fromEntries(counts.map((c) => [c.status, c._count])) as Record<string, number>;
      return { total, pages: Math.max(1, Math.ceil(total / size)), rows, count };
    }),
  approvePayment: adminProcedure.input(z.object({ id: z.string() })).mutation(({ input }) => review(() => approvePayment(input.id))),
  rejectPayment: adminProcedure
    .input(z.object({ id: z.string(), reason: z.string().trim().min(3).max(300) }))
    .mutation(({ input }) => review(() => rejectPayment(input.id, input.reason))),
  telegramStatus: adminProcedure.query(() => telegramStatus()),
  linkTelegram: adminProcedure.mutation(async () => {
    const r = await linkTelegram();
    if (!r.ok) throw new TRPCError({ code: "BAD_REQUEST", message: r.error });
    return r;
  }),
  deleteCode: adminProcedure.input(z.string()).mutation(async ({ ctx, input }) => {
    const r = await ctx.db.activationCode.deleteMany({ where: { id: input, usedAt: null } });
    if (!r.count) throw new TRPCError({ code: "BAD_REQUEST", message: "لا يمكن حذف رمز مستعمل" });
    return r;
  }),
});
