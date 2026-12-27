import { randomInt } from "node:crypto";
import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { parseOptions } from "~/server/access";
import { conversionReport } from "~/server/conversion";
import { getPaymentSettings, paymentSettingsSchema, savePaymentSettings } from "~/server/payments";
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
      const qs = questions.map((q, i) => ({ ...q, options: JSON.stringify(q.options), order: i }));
      return ctx.db.$transaction(async (tx) => {
        if (!id) return tx.exam.create({ data: { ...data, questions: { create: qs } } });
        await tx.question.deleteMany({ where: { examId: id } });
        return tx.exam.update({ where: { id }, data: { ...data, questions: { create: qs } } });
      });
    }),
  togglePublishExam: adminProcedure.input(z.object({ id: z.string(), published: z.boolean() })).mutation(({ ctx, input }) =>
    ctx.db.exam.update({ where: { id: input.id }, data: { published: input.published } }),
  ),
  deleteExam: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.exam.delete({ where: { id: input } })),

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
    const current = await ctx.db.subscription.findFirst({ where: { userId: input.userId, revoked: false, endsAt: { gt: new Date() } }, orderBy: { endsAt: "desc" } });
    const startsAt = current?.endsAt ?? new Date();
    return ctx.db.subscription.create({
      data: { userId: input.userId, planId: input.planId, startsAt, endsAt: new Date(startsAt.getTime() + input.days * DAY), source: "ADMIN" },
    });
  }),
  revoke: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.subscription.update({ where: { id: input }, data: { revoked: true } })),

  // ───────────── Plans & codes ─────────────
  plans: adminProcedure.query(({ ctx }) =>
    ctx.db.plan.findMany({ orderBy: { order: "asc" }, include: { _count: { select: { codes: true, subscriptions: true } } } }),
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
  approvePayment: adminProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) =>
    ctx.db.$transaction(async (tx) => {
      const req = await tx.paymentRequest.findUnique({ where: { id: input.id }, include: { plan: true, user: { select: { name: true } } } });
      if (!req) throw new TRPCError({ code: "NOT_FOUND" });
      if (req.status !== "PENDING") throw new TRPCError({ code: "CONFLICT", message: "تمت معالجة هذا الطلب من قبل" });
      const code = await tx.activationCode.create({
        data: { code: newCode(), planId: req.planId, note: `تحويل بنكي · ${req.phone}` },
      });
      // Guard against two admins approving the same request at once
      const done = await tx.paymentRequest.updateMany({
        where: { id: req.id, status: "PENDING" },
        data: { status: "APPROVED", codeId: code.id, reviewedAt: new Date() },
      });
      if (done.count !== 1) throw new TRPCError({ code: "CONFLICT", message: "تمت معالجة هذا الطلب من قبل" });
      return { code: code.code, phone: req.phone, plan: req.plan.name, name: req.user.name ?? req.payerName ?? "" };
    }),
  ),
  rejectPayment: adminProcedure
    .input(z.object({ id: z.string(), reason: z.string().trim().min(3).max(300) }))
    .mutation(async ({ ctx, input }) => {
      const r = await ctx.db.paymentRequest.updateMany({
        where: { id: input.id, status: "PENDING" },
        data: { status: "REJECTED", adminNote: input.reason, reviewedAt: new Date() },
      });
      if (!r.count) throw new TRPCError({ code: "CONFLICT", message: "تمت معالجة هذا الطلب من قبل" });
      return r;
    }),
  deleteCode: adminProcedure.input(z.string()).mutation(async ({ ctx, input }) => {
    const r = await ctx.db.activationCode.deleteMany({ where: { id: input, usedAt: null } });
    if (!r.count) throw new TRPCError({ code: "BAD_REQUEST", message: "لا يمكن حذف رمز مستعمل" });
    return r;
  }),
});
