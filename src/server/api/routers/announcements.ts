import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { adminProcedure, createTRPCRouter } from "~/server/api/trpc";
import { revalidatePath, revalidateTag } from "next/cache";

import { CATALOG_TAG } from "~/server/catalog";
import { guessGradeSlug, guessMinistrySlug, scrapeEmploiPublic } from "~/server/scrape/emploi-public";
import { syncConcoursPasses } from "~/server/passes";
import { autoPublishNotices, noticeToConcours } from "~/server/scrape/to-concours";

const PAGE = 30;

/** Admin import of notices from emploi-public.ma */
export const announcementsRouter = createTRPCRouter({
  /** Reads the newest list pages of emploi-public.ma and stores new notices. */
  scrape: adminProcedure
    .input(z.object({ pages: z.number().int().min(0).max(15) }))
    .mutation(async ({ input }) => {
      const result = await scrapeEmploiPublic({ pages: input.pages, details: 20 });
      const auto = await autoPublishNotices();
      await syncConcoursPasses();
      revalidateTag(CATALOG_TAG);
      revalidatePath("/concours");
      return { ...result, ...auto };
    }),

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

      const c = await noticeToConcours(a, { ministryId: input.ministryId, publish: false });
      if (!c) throw new TRPCError({ code: "BAD_REQUEST", message: "NO_MINISTRY" });
      return { id: c.id, created: !c.linked };
    }),
});
