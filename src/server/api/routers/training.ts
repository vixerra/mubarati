import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { activeSubscription, canAccess, isAdmin, parseOptions } from "~/server/access";
import { AI_DAILY_LIMIT, aiGradingEnabled, gradeWritten, type RubricLine } from "~/server/ai-grade";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import {
  buildPaper, DIAGNOSTIC_FORMAT, FREE_MOCKS, GRACE_MS, gradePaper, MOCK_FORMAT, parseAnswers, parsePaper, sessionRanking, sessionStatus,
} from "~/server/mock";
import { buildPlan } from "~/server/plan";
import { dayKey, markStudy, recordExamAnswers } from "~/server/study";

type Ctx = { db: typeof import("~/server/db").db; session: { user: { id: string } } };

const answersSchema = z.record(z.string(), z.number().int().min(0).max(9));
export const parseRubric = (s: string): RubricLine[] => {
  try {
    const v = JSON.parse(s) as unknown;
    return Array.isArray(v) ? (v as RubricLine[]).filter((r) => r && typeof r.criterion === "string" && typeof r.points === "number") : [];
  } catch {
    return [];
  }
};

/** Loads an attempt of the current user; finishes it automatically once the time (plus grace) is over. */
async function ownAttempt(ctx: Ctx, id: string) {
  const a = await ctx.db.mockAttempt.findFirst({
    where: { id, userId: ctx.session.user.id },
    include: { category: { select: { name: true, slug: true } }, session: { select: { slug: true, title: true, endsAt: true } } },
  });
  if (!a) throw new TRPCError({ code: "NOT_FOUND" });
  return a;
}

async function finish(ctx: Ctx, a: Awaited<ReturnType<typeof ownAttempt>>, answers: Record<string, number>) {
  const paper = parsePaper(a.paper);
  const g = await gradePaper(ctx.db, paper, answers);
  // Only one submission wins (double click, two tabs)
  const done = await ctx.db.mockAttempt.updateMany({
    where: { id: a.id, submittedAt: null },
    data: { answers: JSON.stringify(answers), submittedAt: new Date(), correct: g.correct, total: g.total, score: g.score, breakdown: JSON.stringify(g.breakdown) },
  });
  if (done.count === 1) {
    try {
      // Blank answers (often the clock ran out) do not flood the review deck: only real mistakes and successes count
      await recordExamAnswers(ctx.db, ctx.session.user.id, g.results.filter((r) => r.choice !== null));
      await markStudy(ctx.db, ctx.session.user.id);
    } catch (e) {
      console.error("mock bookkeeping failed", e);
    }
  }
}

export const trainingRouter = createTRPCRouter({
  // ───────────── Full mock exam ─────────────
  /** Draws a new paper for a specialty and starts the timer. */
  mockStart: protectedProcedure
    .input(z.object({ categoryId: z.string(), kind: z.enum(["mock", "diagnostic"]) }))
    .mutation(async ({ ctx, input }) => {
      const uid = ctx.session.user.id;
      const cat = await ctx.db.category.findFirst({ where: { id: input.categoryId, published: true }, select: { id: true } });
      if (!cat) throw new TRPCError({ code: "NOT_FOUND" });
      if (input.kind === "mock" && !(await activeSubscription(uid)) && !(await isAdmin(uid))) {
        const used = await ctx.db.mockAttempt.count({ where: { userId: uid, kind: "mock" } });
        if (used >= FREE_MOCKS) throw new TRPCError({ code: "FORBIDDEN", message: "PAYWALL" });
      }
      // An unfinished paper of the same kind is resumed rather than replaced
      const open = await ctx.db.mockAttempt.findFirst({ where: { userId: uid, categoryId: cat.id, kind: input.kind, submittedAt: null }, orderBy: { startedAt: "desc" } });
      if (open && open.startedAt.getTime() + open.durationMin * 60_000 > Date.now()) return { id: open.id };

      const f = input.kind === "diagnostic" ? DIAGNOSTIC_FORMAT : MOCK_FORMAT;
      const paper = await buildPaper(ctx.db, cat.id, f);
      if (paper.length < 5) throw new TRPCError({ code: "BAD_REQUEST", message: "لا توجد أسئلة كافية في هذا التخصص بعد" });
      const a = await ctx.db.mockAttempt.create({
        data: { userId: uid, categoryId: cat.id, kind: input.kind, paper: JSON.stringify(paper), total: paper.length, durationMin: Math.max(10, Math.round(paper.length * f.minPerQuestion)) },
      });
      return { id: a.id };
    }),

  /** The paper (without answers) while it runs; the full correction once submitted. */
  mockGet: protectedProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
    let a = await ownAttempt(ctx, input.id);
    const endsAt = a.startedAt.getTime() + a.durationMin * 60_000;
    if (!a.submittedAt && Date.now() > endsAt + GRACE_MS) {
      await finish(ctx, a, parseAnswers(a.answers));
      a = await ownAttempt(ctx, input.id);
    }
    const paper = parsePaper(a.paper);
    const qs = await ctx.db.question.findMany({
      where: { id: { in: paper.map((p) => p.id) } },
      select: { id: true, text: true, options: true, answer: true, explanation: true, exam: { select: { lang: true, title: true } } },
    });
    const byId = new Map(qs.map((q) => [q.id, q]));
    const submitted = !!a.submittedAt;
    // National mock: the correction stays hidden until the session closes (no leaks during the window)
    const showCorrection = submitted && (!a.session || Date.now() > a.session.endsAt.getTime());
    const questions = paper.flatMap((p) => {
      const q = byId.get(p.id);
      if (!q) return [];
      return [{
        id: q.id, part: p.part, text: q.text, options: parseOptions(q.options), lang: q.exam.lang, topic: q.exam.title,
        ...(showCorrection ? { answer: q.answer, explanation: q.explanation } : {}),
      }];
    });
    let rank: { position: number; of: number } | null = null;
    if (submitted && a.sessionId && showCorrection) {
      const r = await sessionRanking(ctx.db, a.sessionId, a.categoryId);
      rank = { position: r.findIndex((x) => x.id === a.id) + 1, of: r.length };
    }
    return {
      id: a.id, kind: a.kind, category: a.category, session: a.session, durationMin: a.durationMin,
      startedAt: a.startedAt, endsAt: new Date(endsAt), now: new Date(), submittedAt: a.submittedAt,
      answers: parseAnswers(a.answers), questions,
      result: submitted ? { correct: a.correct, total: a.total, score: a.score, breakdown: JSON.parse(a.breakdown) as import("~/server/mock").Breakdown } : null,
      showCorrection, rank,
    };
  }),

  /** Autosave while the paper runs (resume after a reload or on another device). */
  mockSave: protectedProcedure.input(z.object({ id: z.string(), answers: answersSchema })).mutation(async ({ ctx, input }) => {
    await ctx.db.mockAttempt.updateMany({ where: { id: input.id, userId: ctx.session.user.id, submittedAt: null }, data: { answers: JSON.stringify(input.answers) } });
    return { ok: true };
  }),

  mockSubmit: protectedProcedure.input(z.object({ id: z.string(), answers: answersSchema })).mutation(async ({ ctx, input }) => {
    const a = await ownAttempt(ctx, input.id);
    if (a.submittedAt) return { ok: true };
    const late = Date.now() > a.startedAt.getTime() + a.durationMin * 60_000 + GRACE_MS;
    // Past the deadline only what was saved in time counts
    await finish(ctx, a, late ? parseAnswers(a.answers) : input.answers);
    return { ok: true };
  }),

  myMocks: protectedProcedure.query(({ ctx }) =>
    ctx.db.mockAttempt.findMany({
      where: { userId: ctx.session.user.id, submittedAt: { not: null } },
      orderBy: { submittedAt: "desc" },
      take: 10,
      select: { id: true, kind: true, score: true, submittedAt: true, category: { select: { name: true } }, session: { select: { title: true } } },
    }),
  ),

  // ───────────── National mock ─────────────
  sessionRegister: protectedProcedure.input(z.object({ sessionId: z.string(), on: z.boolean() })).mutation(async ({ ctx, input }) => {
    const s = await ctx.db.mockSession.findFirst({ where: { id: input.sessionId, published: true }, select: { id: true, endsAt: true } });
    if (!s || s.endsAt < new Date()) throw new TRPCError({ code: "NOT_FOUND" });
    await ctx.db.mockSession.update({
      where: { id: s.id },
      data: { registrants: input.on ? { connect: { id: ctx.session.user.id } } : { disconnect: { id: ctx.session.user.id } } },
    });
    return { registered: input.on };
  }),

  /** Starts (or resumes) the national paper of a specialty: same questions for everyone, own order. */
  sessionStart: protectedProcedure.input(z.object({ sessionId: z.string(), categoryId: z.string() })).mutation(async ({ ctx, input }) => {
    const uid = ctx.session.user.id;
    const s = await ctx.db.mockSession.findFirst({
      where: { id: input.sessionId, published: true },
      include: { specialties: { where: { id: input.categoryId }, select: { id: true } } },
    });
    if (!s || !s.specialties.length) throw new TRPCError({ code: "NOT_FOUND" });
    const status = sessionStatus(s);
    if (status !== "live") throw new TRPCError({ code: "BAD_REQUEST", message: status === "upcoming" ? "لم تبدأ المباراة بعد" : "انتهت المباراة" });
    if (!(await canAccess(uid, s.isFree))) throw new TRPCError({ code: "FORBIDDEN", message: "PAYWALL" });

    const existing = await ctx.db.mockAttempt.findUnique({ where: { sessionId_userId: { sessionId: s.id, userId: uid } } });
    if (existing) return { id: existing.id };
    const paper = await buildPaper(ctx.db, input.categoryId, { common: s.commonCount, spec: s.specCount }, `${s.id}:${input.categoryId}`);
    if (paper.length < 5) throw new TRPCError({ code: "BAD_REQUEST", message: "لا توجد أسئلة كافية في هذا التخصص" });
    // The timer may not run past the end of the window
    const durationMin = Math.max(5, Math.min(s.durationMin, Math.floor((s.endsAt.getTime() - Date.now()) / 60_000)));
    const a = await ctx.db.mockAttempt.create({
      data: { userId: uid, categoryId: input.categoryId, sessionId: s.id, kind: "national", paper: JSON.stringify(paper), total: paper.length, durationMin },
    });
    await ctx.db.mockSession.update({ where: { id: s.id }, data: { registrants: { connect: { id: uid } } } });
    return { id: a.id };
  }),

  // ───────────── Written test ─────────────
  writtenSubmit: protectedProcedure
    .input(z.object({ taskId: z.string(), text: z.string().trim().min(30, "الجواب قصير جدا").max(30_000), durationSec: z.number().int().min(0).max(6 * 3600) }))
    .mutation(async ({ ctx, input }) => {
      const t = await ctx.db.writtenTask.findFirst({ where: { id: input.taskId, published: true } });
      if (!t) throw new TRPCError({ code: "NOT_FOUND" });
      if (!(await canAccess(ctx.session.user.id, t.isFree))) throw new TRPCError({ code: "FORBIDDEN", message: "PAYWALL" });
      const a = await ctx.db.writtenAttempt.create({ data: { userId: ctx.session.user.id, taskId: t.id, text: input.text, durationSec: input.durationSec } });
      await markStudy(ctx.db, ctx.session.user.id).catch(() => undefined);
      return { id: a.id };
    }),

  writtenGet: protectedProcedure.input(z.object({ id: z.string() })).query(async ({ ctx, input }) => {
    const a = await ctx.db.writtenAttempt.findFirst({ where: { id: input.id, userId: ctx.session.user.id }, include: { task: true } });
    if (!a) throw new TRPCError({ code: "NOT_FOUND" });
    const uid = ctx.session.user.id;
    const premium = !!(await activeSubscription(uid)) || (await isAdmin(uid));
    const usedToday = await ctx.db.writtenAttempt.count({ where: { userId: uid, aiScore: { not: null }, createdAt: { gte: new Date(`${dayKey()}T00:00:00+01:00`) } } });
    return {
      id: a.id, text: a.text, durationSec: a.durationSec, createdAt: a.createdAt,
      task: { id: a.task.id, title: a.task.title, prompt: a.task.prompt, modelAnswer: a.task.modelAnswer, rubric: parseRubric(a.task.rubric), lang: a.task.lang, wordsMin: a.task.wordsMin },
      selfScores: a.selfScores ? (JSON.parse(a.selfScores) as number[]) : null,
      selfScore: a.selfScore, aiScore: a.aiScore,
      aiFeedback: a.aiFeedback ? (JSON.parse(a.aiFeedback) as import("~/server/ai-grade").AiFeedback) : null,
      ai: { enabled: aiGradingEnabled(), premium, left: Math.max(0, AI_DAILY_LIMIT - usedToday) },
    };
  }),

  writtenSelfScore: protectedProcedure.input(z.object({ id: z.string(), scores: z.array(z.number().min(0).max(20)).max(20) })).mutation(async ({ ctx, input }) => {
    const a = await ctx.db.writtenAttempt.findFirst({ where: { id: input.id, userId: ctx.session.user.id }, include: { task: { select: { rubric: true } } } });
    if (!a) throw new TRPCError({ code: "NOT_FOUND" });
    const rubric = parseRubric(a.task.rubric);
    const scores = rubric.map((r, i) => Math.max(0, Math.min(r.points, input.scores[i] ?? 0)));
    const total = Math.round(scores.reduce((x, y) => x + y, 0) * 10) / 10;
    await ctx.db.writtenAttempt.update({ where: { id: a.id }, data: { selfScores: JSON.stringify(scores), selfScore: total } });
    return { total };
  }),

  writtenAiCorrect: protectedProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    const uid = ctx.session.user.id;
    if (!aiGradingEnabled()) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "التصحيح الآلي غير مفعل" });
    if (!(await activeSubscription(uid)) && !(await isAdmin(uid))) throw new TRPCError({ code: "FORBIDDEN", message: "PAYWALL" });
    const a = await ctx.db.writtenAttempt.findFirst({ where: { id: input.id, userId: uid }, include: { task: true } });
    if (!a) throw new TRPCError({ code: "NOT_FOUND" });
    if (a.aiFeedback) return { total: a.aiScore };
    const usedToday = await ctx.db.writtenAttempt.count({ where: { userId: uid, aiScore: { not: null }, createdAt: { gte: new Date(`${dayKey()}T00:00:00+01:00`) } } });
    if (usedToday >= AI_DAILY_LIMIT && !(await isAdmin(uid))) throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: `بلغت حد ${AI_DAILY_LIMIT} تصحيحات آلية اليوم` });
    try {
      const fb = await gradeWritten({ prompt: a.task.prompt, modelAnswer: a.task.modelAnswer, rubric: parseRubric(a.task.rubric), text: a.text, lang: a.task.lang });
      await ctx.db.writtenAttempt.update({ where: { id: a.id }, data: { aiScore: fb.total, aiFeedback: JSON.stringify(fb) } });
      return { total: fb.total };
    } catch (e) {
      console.error("AI grading failed", e);
      throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "تعذر التصحيح الآلي الآن، أعد المحاولة بعد قليل" });
    }
  }),

  // ───────────── Revision plan ─────────────
  plan: protectedProcedure.query(({ ctx }) => buildPlan(ctx.db, ctx.session.user.id)),

  planToggle: protectedProcedure
    .input(z.object({ day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), key: z.string().min(2).max(80), done: z.boolean() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      if (input.done) {
        await ctx.db.planCheck.upsert({ where: { userId_day_key: { userId, day: input.day, key: input.key } }, create: { userId, day: input.day, key: input.key }, update: {} });
        if (input.day === dayKey()) await markStudy(ctx.db, userId).catch(() => undefined);
      } else {
        await ctx.db.planCheck.deleteMany({ where: { userId, day: input.day, key: input.key } });
      }
      return { ok: true };
    }),
});
