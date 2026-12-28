import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { guessFields, guessLevels } from "~/lib/concours";

import { adminProcedure, createTRPCRouter } from "~/server/api/trpc";
import { guessGradeSlug, guessMinistrySlug, scrapeEmploiPublic } from "~/server/scrape/emploi-public";

const PAGE = 30;

/** Admin import of notices from emploi-public.ma */
export const announcementsRouter = createTRPCRouter({
  /** Reads the newest list pages of emploi-public.ma and stores new notices. */
  scrape: adminProcedure
    .input(z.object({ pages: z.number().int().min(0).max(15) }))
    .mutation(({ input }) => scrapeEmploiPublic({ pages: input.pages, details: 20 })),

  list: adminProcedure
    .input(
      z.object({
        filter: z.enum(["all", "open", "visible", "hidden", "imported"]).default("all"),
        q: z.string().trim().max(100).default(""),
        page: z.number().int().min(0).default(0),
      }),
    )
    .query(async ({ ctx, input }) => {
      const now = new Date();
      const where = {
        ...(input.filter === "open" && { deadline: { gte: now } }),
        ...(input.filter === "visible" && { visible: true }),
        ...(input.filter === "hidden" && { visible: false }),
        ...(input.filter === "imported" && { concoursId: { not: null } }),
        ...(input.q && {
          OR: [
            { title: { contains: input.q, mode: "insensitive" as const } },
            { organizer: { contains: input.q, mode: "insensitive" as const } },
            { grade: { contains: input.q, mode: "insensitive" as const } },
            { specialty: { contains: input.q, mode: "insensitive" as const } },
            { code: { contains: input.q } },
          ],
        }),
      };
      const [rows, total, stats, last] = await Promise.all([
        ctx.db.announcement.findMany({
          where,
          orderBy: [{ publishedAt: { sort: "desc", nulls: "last" } }, { code: "desc" }],
          skip: input.page * PAGE,
          take: PAGE,
          include: { concours: { select: { id: true, slug: true, published: true } } },
        }),
        ctx.db.announcement.count({ where }),
        Promise.all([
          ctx.db.announcement.count(),
          ctx.db.announcement.count({ where: { deadline: { gte: now } } }),
          ctx.db.announcement.count({ where: { visible: true, deadline: { gte: now } } }),
          ctx.db.announcement.count({ where: { concoursId: { not: null } } }),
        ]),
        ctx.db.announcement.findFirst({ orderBy: { updatedAt: "desc" }, select: { updatedAt: true } }),
      ]);
      return {
        rows: rows.map((r) => ({ ...r, guess: { ministry: guessMinistrySlug(r.organizer), grade: guessGradeSlug(`${r.grade} ${r.title}`) } })),
        total,
        pageSize: PAGE,
        stats: { all: stats[0], open: stats[1], shown: stats[2], imported: stats[3] },
        lastRun: last?.updatedAt ?? null,
      };
    }),

  setVisible: adminProcedure
    .input(z.object({ ids: z.array(z.string()).min(1).max(500), visible: z.boolean() }))
    .mutation(({ ctx, input }) => ctx.db.announcement.updateMany({ where: { id: { in: input.ids } }, data: { visible: input.visible } })),

  delete: adminProcedure
    .input(z.object({ ids: z.array(z.string()).min(1).max(500) }))
    .mutation(({ ctx, input }) => ctx.db.announcement.deleteMany({ where: { id: { in: input.ids } } })),

  /**
   * Creates a hidden Concours from a notice (ministry and grade guessed from the text,
   * or chosen), so the admin can complete it in the concours editor and publish it.
   */
  toConcours: adminProcedure
    .input(z.object({ id: z.string(), ministryId: z.string().optional() }))
    .mutation(async ({ ctx, input }) => {
      const a = await ctx.db.announcement.findUnique({ where: { id: input.id } });
      if (!a) throw new TRPCError({ code: "NOT_FOUND" });
      if (a.concoursId) return { id: a.concoursId, created: false };

      const ministrySlug = guessMinistrySlug(a.organizer);
      const ministry = input.ministryId
        ? await ctx.db.ministry.findUnique({ where: { id: input.ministryId }, select: { id: true } })
        : ministrySlug
          ? await ctx.db.ministry.findUnique({ where: { slug: ministrySlug }, select: { id: true } })
          : null;
      if (!ministry) throw new TRPCError({ code: "BAD_REQUEST", message: "NO_MINISTRY" });

      const gradeSlug = guessGradeSlug(`${a.grade} ${a.title}`);
      const grade = gradeSlug ? await ctx.db.grade.findUnique({ where: { slug: gradeSlug }, select: { id: true } }) : null;
      const specialties = grade
        ? await ctx.db.category.findMany({ where: { ministryId: ministry.id, gradeId: grade.id, published: true }, select: { id: true } })
        : [];

      const base = `ep-${(a.code || a.externalId.slice(0, 8)).replace(/[^0-9a-z]+/gi, "-").toLowerCase()}`.replace(/-+$/, "");
      let slug = base;
      for (let i = 2; await ctx.db.concours.findUnique({ where: { slug }, select: { id: true } }); i++) slug = `${base}-${i}`;

      const c = await ctx.db.concours.create({
        data: {
          slug,
          title: a.title,
          organizer: a.organizer,
          ministryId: ministry.id,
          gradeId: grade?.id ?? null,
          posts: a.posts,
          deadline: a.deadline,
          examDate: a.examDate,
          applyUrl: a.applyUrl || a.url,
          sourceUrl: a.url,
          diplomas: a.specialty ? `التخصص: ${a.specialty}` : "",
          // Guessed from the notice (specialty and grade text): the admin can correct them in the editor
          levels: guessLevels(`${a.grade} ${a.title}`).join(","),
          fields: guessFields(a.specialty).join(","),
          maxAge: 0,
          notes: a.code ? `رمز المباراة على بوابة التشغيل العمومي: ${a.code}` : "",
          published: false,
          specialties: { connect: specialties },
        },
      });
      await ctx.db.announcement.update({ where: { id: a.id }, data: { concoursId: c.id } });
      return { id: c.id, created: true };
    }),
});
