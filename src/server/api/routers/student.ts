import { TRPCError } from "@trpc/server";
import bcrypt from "bcryptjs";
import { z } from "zod";

import { canAccess, to20 } from "~/server/access";
import { getPaymentSettings } from "~/server/payments";
import { markStudy, percentileFor, recordExamAnswers } from "~/server/study";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "~/server/api/trpc";

export const authRouter = createTRPCRouter({
  register: publicProcedure
    .input(
      z.object({
        name: z.string().trim().min(2).max(80),
        email: z.string().trim().toLowerCase().email(),
        phone: z.string().trim().max(20).optional(),
        password: z.string().min(8).max(100),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const exists = await ctx.db.user.findUnique({ where: { email: input.email } });
      if (exists) throw new TRPCError({ code: "CONFLICT", message: "هذا البريد مسجل من قبل" });
      await ctx.db.user.create({
        data: {
          name: input.name,
          email: input.email,
          phone: input.phone || null,
          passwordHash: await bcrypt.hash(input.password, 10),
        },
      });
      return { ok: true };
    }),
});

async function loadExam(ctx: { db: typeof import("~/server/db").db }, examId: string, userId: string) {
  const exam = await ctx.db.exam.findUnique({
    where: { id: examId },
    include: { questions: { orderBy: { order: "asc" } } },
  });
  if (!exam?.published) throw new TRPCError({ code: "NOT_FOUND" });
  if (!(await canAccess(userId, exam.isFree))) throw new TRPCError({ code: "FORBIDDEN", message: "يتطلب اشتراكا" });
  return exam;
}

export const examRouter = createTRPCRouter({
  /** Practice mode: correct one question immediately. */
  check: protectedProcedure
    .input(z.object({ examId: z.string(), questionId: z.string(), choice: z.number().int().min(0) }))
    .mutation(async ({ ctx, input }) => {
      const exam = await loadExam(ctx, input.examId, ctx.session.user.id);
      const q = exam.questions.find((x) => x.id === input.questionId);
      if (!q) throw new TRPCError({ code: "NOT_FOUND" });
      return { correct: q.answer === input.choice, answer: q.answer, explanation: q.explanation };
    }),

  /** Grade the whole paper, save the attempt, return the full correction. */
  submit: protectedProcedure
    .input(
      z.object({
        examId: z.string(),
        mode: z.enum(["practice", "timed"]),
        /** The questions drawn for this attempt, in the order they were shown. */
        questionIds: z.array(z.string()).min(1).max(300),
        answers: z.record(z.string(), z.number().int().min(0).nullable()),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const exam = await loadExam(ctx, input.examId, ctx.session.user.id);
      const byId = new Map(exam.questions.map((q) => [q.id, q]));
      const paper = [...new Set(input.questionIds)].map((id) => byId.get(id));
      if (paper.some((q) => !q)) throw new TRPCError({ code: "BAD_REQUEST", message: "أسئلة غير صالحة" });
      const results = paper.map((q) => q!).map((q) => {
        const choice = input.answers[q.id] ?? null;
        return { id: q.id, choice, answer: q.answer, correct: choice === q.answer, explanation: q.explanation };
      });
      const correct = results.filter((r) => r.correct).length;
      const score = to20(correct, results.length);
      await ctx.db.attempt.create({
        data: {
          userId: ctx.session.user.id,
          examId: exam.id,
          mode: input.mode,
          answers: JSON.stringify(Object.fromEntries(results.map((r) => [r.id, r.choice]))),
          correct,
          total: results.length,
          score,
        },
      });
      const best = await ctx.db.attempt.aggregate({
        where: { userId: ctx.session.user.id, examId: exam.id },
        _max: { score: true },
      });
      // Review deck, streak and ranking never block the result
      let rank: { beatPct: number; others: number } | null = null;
      try {
        await recordExamAnswers(ctx.db, ctx.session.user.id, results);
        await markStudy(ctx.db, ctx.session.user.id);
        rank = await percentileFor(ctx.db, exam.id, ctx.session.user.id, best._max.score ?? score);
      } catch (e) {
        console.error("study bookkeeping failed", e);
      }
      const wrong = results.filter((r) => !r.correct).length;
      return { results, correct, total: results.length, score, best: best._max.score ?? score, rank, toReview: wrong };
    }),
});

export const billingRouter = createTRPCRouter({
  /** Bank details for the payment pop-up. */
  paymentInfo: protectedProcedure.query(() => getPaymentSettings()),
  /** The student's own transfer requests, newest first (the code shows once approved). */
  myPayments: protectedProcedure.query(({ ctx }) =>
    ctx.db.paymentRequest.findMany({
      where: { userId: ctx.session.user.id },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true, status: true, amountMad: true, createdAt: true, reviewedAt: true, adminNote: true,
        plan: { select: { name: true } },
        code: { select: { code: true, usedAt: true } },
      },
    }),
  ),
  redeem: protectedProcedure
    .input(z.object({ code: z.string().trim().min(4).max(40) }))
    .mutation(async ({ ctx, input }) => {
      const code = input.code.toUpperCase().replace(/\s+/g, "");
      return ctx.db.$transaction(async (tx) => {
        const row = await tx.activationCode.findUnique({ where: { code }, include: { plan: true } });
        if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "الرمز غير صحيح" });
        if (row.usedAt) throw new TRPCError({ code: "CONFLICT", message: "هذا الرمز مستعمل من قبل" });
        // Guard against two simultaneous redemptions of the same code
        const claimed = await tx.activationCode.updateMany({
          where: { id: row.id, usedAt: null },
          data: { usedAt: new Date(), usedById: ctx.session.user.id },
        });
        if (claimed.count !== 1) throw new TRPCError({ code: "CONFLICT", message: "هذا الرمز مستعمل من قبل" });

        // Extend from the end of the current subscription if there is one
        const current = await tx.subscription.findFirst({
          where: { userId: ctx.session.user.id, revoked: false, endsAt: { gt: new Date() } },
          orderBy: { endsAt: "desc" },
        });
        const startsAt = current ? current.endsAt : new Date();
        const endsAt = new Date(startsAt.getTime() + row.plan.durationDays * 86_400_000);
        await tx.subscription.create({
          data: { userId: ctx.session.user.id, planId: row.planId, startsAt, endsAt, source: "CODE" },
        });
        return { plan: row.plan.name, endsAt };
      });
    }),
});

