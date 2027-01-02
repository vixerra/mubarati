import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { adminProcedure, createTRPCRouter } from "~/server/api/trpc";

const rubricLine = z.object({ criterion: z.string().trim().min(2).max(200), points: z.number().min(0.5).max(20), hint: z.string().trim().max(400).optional() });
/** "2027-01-16T10:00" entered in Morocco time */
const localDateTime = z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
const toDate = (s: string) => new Date(`${s}:00+01:00`);

/** Admin content of phase 2: national mock sessions, written tests, oral questions. */
export const trainingAdminRouter = createTRPCRouter({
  // ───────────── National mock sessions ─────────────
  sessions: adminProcedure.query(({ ctx }) =>
    ctx.db.mockSession.findMany({
      orderBy: { startsAt: "desc" },
      include: { specialties: { select: { id: true, name: true } }, _count: { select: { registrants: true, attempts: true } } },
    }),
  ),
  saveSession: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        slug: z.string().trim().min(3).max(60).regex(/^[a-z0-9-]+$/),
        title: z.string().trim().min(5).max(200),
        description: z.string().trim().max(3000).default(""),
        startsAt: localDateTime,
        endsAt: localDateTime,
        durationMin: z.number().int().min(10).max(300),
        commonCount: z.number().int().min(0).max(100),
        specCount: z.number().int().min(1).max(200),
        isFree: z.boolean(),
        published: z.boolean(),
        specialtyIds: z.array(z.string()).min(1).max(200),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, specialtyIds, startsAt, endsAt, ...rest } = input;
      const s = toDate(startsAt), e = toDate(endsAt);
      if (e <= s) throw new TRPCError({ code: "BAD_REQUEST", message: "يجب أن تكون النهاية بعد البداية" });
      const clash = await ctx.db.mockSession.findFirst({ where: { slug: rest.slug, NOT: id ? { id } : undefined } });
      if (clash) throw new TRPCError({ code: "CONFLICT", message: "المعرّف مستعمل" });
      const data = { ...rest, startsAt: s, endsAt: e };
      const specialties = specialtyIds.map((x) => ({ id: x }));
      return id
        ? ctx.db.mockSession.update({ where: { id }, data: { ...data, specialties: { set: specialties } } })
        : ctx.db.mockSession.create({ data: { ...data, specialties: { connect: specialties } } });
    }),
  deleteSession: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.mockSession.delete({ where: { id: input } })),

  // ───────────── Written tests ─────────────
  written: adminProcedure.query(({ ctx }) =>
    ctx.db.writtenTask.findMany({
      orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      include: { category: { select: { id: true, name: true } }, ministry: { select: { id: true, shortName: true, name: true } }, _count: { select: { attempts: true } } },
    }),
  ),
  saveWritten: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        title: z.string().trim().min(3).max(200),
        kind: z.enum(["essay", "case", "synthesis", "technical"]),
        prompt: z.string().trim().min(10).max(8000),
        durationMin: z.number().int().min(10).max(300),
        wordsMin: z.number().int().min(0).max(5000),
        modelAnswer: z.string().trim().min(10).max(12000),
        rubric: z.array(rubricLine).min(1).max(12),
        lang: z.enum(["ar", "fr"]),
        categoryId: z.string().nullable(),
        ministryId: z.string().nullable(),
        isFree: z.boolean(),
        published: z.boolean(),
        order: z.number().int().default(0),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, rubric, ...rest } = input;
      const sum = rubric.reduce((a, r) => a + r.points, 0);
      if (Math.abs(sum - 20) > 0.01) throw new TRPCError({ code: "BAD_REQUEST", message: `مجموع نقط الشبكة ${sum} وليس 20` });
      const data = { ...rest, rubric: JSON.stringify(rubric) };
      return id ? ctx.db.writtenTask.update({ where: { id }, data }) : ctx.db.writtenTask.create({ data });
    }),
  deleteWritten: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.writtenTask.delete({ where: { id: input } })),

  // ───────────── Oral questions ─────────────
  oral: adminProcedure.query(({ ctx }) =>
    ctx.db.oralQuestion.findMany({ orderBy: [{ ministryId: "asc" }, { order: "asc" }], include: { ministry: { select: { id: true, shortName: true, name: true } } } }),
  ),
  saveOral: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        ministryId: z.string().nullable(),
        kind: z.enum(["motivation", "ministry", "situation", "personality", "technical"]),
        question: z.string().trim().min(5).max(500),
        tips: z.string().trim().max(3000).default(""),
        sample: z.string().trim().max(4000).default(""),
        lang: z.enum(["ar", "fr"]).optional(), // left out: unchanged on edit, "ar" on create
        order: z.number().int().default(0),
        published: z.boolean(),
      }),
    )
    .mutation(({ ctx, input }) => {
      const { id, ...data } = input;
      return id ? ctx.db.oralQuestion.update({ where: { id }, data }) : ctx.db.oralQuestion.create({ data });
    }),
  deleteOral: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.oralQuestion.delete({ where: { id: input } })),
});
