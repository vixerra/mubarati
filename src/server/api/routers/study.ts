import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { dayKey, markStudy, MASTERED_BOX, nextBox, pickDailyQuestion } from "~/server/study";

const parseOptions = (s: string) => {
  try {
    const v = JSON.parse(s) as unknown;
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
};

export const studyRouter = createTRPCRouter({
  /** "Mon concours": the specialty prepared and the exam date (both optional). */
  setGoal: protectedProcedure
    .input(
      z.object({
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
        categoryId: z.string().nullable(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      let goalDate: Date | null = null;
      if (input.date) {
        goalDate = new Date(`${input.date}T09:00:00+01:00`);
        if (Number.isNaN(+goalDate) || input.date < dayKey()) throw new TRPCError({ code: "BAD_REQUEST", message: "اختر تاريخا قادما" });
        if (+goalDate - Date.now() > 2 * 365 * 86_400_000) throw new TRPCError({ code: "BAD_REQUEST", message: "التاريخ بعيد جدا" });
      }
      if (input.categoryId) {
        const c = await ctx.db.category.findFirst({ where: { id: input.categoryId, published: true } });
        if (!c) throw new TRPCError({ code: "BAD_REQUEST", message: "التخصص غير موجود" });
      }
      await ctx.db.user.update({ where: { id: ctx.session.user.id }, data: { goalDate, goalCategoryId: input.categoryId } });
      return { ok: true };
    }),

  /** Review deck: questions due now (max 20) and deck counters. */
  reviewDue: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const now = new Date();
    const [items, due, learning, mastered] = await Promise.all([
      ctx.db.reviewItem.findMany({
        where: { userId, box: { lt: MASTERED_BOX }, dueAt: { lte: now } },
        orderBy: [{ box: "asc" }, { dueAt: "asc" }],
        take: 20,
        select: {
          id: true, box: true, wrongCount: true,
          question: { select: { text: true, options: true, exam: { select: { title: true, lang: true } } } },
        },
      }),
      ctx.db.reviewItem.count({ where: { userId, box: { lt: MASTERED_BOX }, dueAt: { lte: now } } }),
      ctx.db.reviewItem.count({ where: { userId, box: { lt: MASTERED_BOX } } }),
      ctx.db.reviewItem.count({ where: { userId, box: MASTERED_BOX } }),
    ]);
    const next = due
      ? null
      : await ctx.db.reviewItem.findFirst({ where: { userId, box: { lt: MASTERED_BOX } }, orderBy: { dueAt: "asc" }, select: { dueAt: true } });
    return {
      items: items.map((it) => ({ ...it, question: { ...it.question, options: parseOptions(it.question.options) } })),
      due,
      learning,
      mastered,
      nextDueAt: next?.dueAt ?? null,
    };
  }),

  reviewAnswer: protectedProcedure
    .input(z.object({ itemId: z.string(), choice: z.number().int().min(0) }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const item = await ctx.db.reviewItem.findFirst({
        where: { id: input.itemId, userId },
        include: { question: { select: { answer: true, explanation: true } } },
      });
      if (!item) throw new TRPCError({ code: "NOT_FOUND" });
      const correct = item.question.answer === input.choice;
      const upd = nextBox(item.box, correct);
      await ctx.db.reviewItem.update({
        where: { id: item.id },
        data: { ...upd, ...(correct ? {} : { wrongCount: { increment: 1 } }) },
      });
      await markStudy(ctx.db, userId);
      return { correct, answer: item.question.answer, explanation: item.question.explanation, box: upd.box, mastered: upd.box === MASTERED_BOX };
    }),

  /** Question of the day for the student's specialty (or from the free exams). */
  daily: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.session.user.id;
    const user = await ctx.db.user.findUnique({ where: { id: userId }, select: { goalCategoryId: true } });
    const q = await pickDailyQuestion(ctx.db, user?.goalCategoryId ?? null);
    if (!q) return null;
    const day = dayKey();
    const [mine, total, right] = await Promise.all([
      ctx.db.dailyAnswer.findUnique({ where: { userId_day: { userId, day } } }),
      ctx.db.dailyAnswer.count({ where: { day, questionId: q.id } }),
      ctx.db.dailyAnswer.count({ where: { day, questionId: q.id, correct: true } }),
    ]);
    const answeredThis = mine && mine.questionId === q.id ? mine : null;
    return {
      id: q.id,
      text: q.text,
      options: parseOptions(q.options),
      lang: q.exam.lang,
      source: q.exam.category.name,
      mine: answeredThis ? { choice: answeredThis.choice, correct: answeredThis.correct, answer: q.answer, explanation: q.explanation } : null,
      stats: { total, right },
    };
  }),

  dailyAnswer: protectedProcedure.input(z.object({ choice: z.number().int().min(0) })).mutation(async ({ ctx, input }) => {
    const userId = ctx.session.user.id;
    const user = await ctx.db.user.findUnique({ where: { id: userId }, select: { goalCategoryId: true } });
    const q = await pickDailyQuestion(ctx.db, user?.goalCategoryId ?? null);
    if (!q) throw new TRPCError({ code: "NOT_FOUND" });
    const day = dayKey();
    const existing = await ctx.db.dailyAnswer.findUnique({ where: { userId_day: { userId, day } } });
    if (existing) throw new TRPCError({ code: "CONFLICT", message: "أجبت عن سؤال اليوم، عد غدا" });
    const correct = q.answer === input.choice;
    await ctx.db.dailyAnswer.create({ data: { userId, day, questionId: q.id, choice: input.choice, correct } });
    if (!correct) {
      await ctx.db.reviewItem.upsert({
        where: { userId_questionId: { userId, questionId: q.id } },
        create: { userId, questionId: q.id },
        update: { box: 1, dueAt: new Date(), wrongCount: { increment: 1 } },
      });
    }
    await markStudy(ctx.db, userId);
    const [total, right] = await Promise.all([
      ctx.db.dailyAnswer.count({ where: { day, questionId: q.id } }),
      ctx.db.dailyAnswer.count({ where: { day, questionId: q.id, correct: true } }),
    ]);
    return { correct, answer: q.answer, explanation: q.explanation, stats: { total, right } };
  }),
});
