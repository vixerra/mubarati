import { TRPCError } from "@trpc/server";
import { z } from "zod";

import { FIELDS, LEVELS } from "~/lib/concours";
import { syncConcoursPasses } from "~/server/passes";
import { adminProcedure, createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

const levelKey = z.enum(LEVELS.map((l) => l.key) as [string, ...string[]]);
const fieldKey = z.enum(FIELDS.map((f) => f.key) as [string, ...string[]]);
const thisYear = new Date().getFullYear();
const dateOrNull = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable();
/** Calendar date entered in Morocco → stored at 09:00 Morocco time */
const toDate = (s: string | null) => (s ? new Date(`${s}T09:00:00+01:00`) : null);

export const concoursRouter = createTRPCRouter({
  /** Eligibility profile, saved so the dashboard can show matching concours. */
  saveProfile: protectedProcedure
    .input(z.object({ level: levelKey.or(z.literal("")), field: fieldKey.or(z.literal("")), birthYear: z.number().int().min(thisYear - 70).max(thisYear - 15).nullable() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.user.update({
        where: { id: ctx.session.user.id },
        data: { eligLevel: input.level || null, eligField: input.field || null, birthYear: input.birthYear },
      });
      return { ok: true };
    }),

  /** Follow or unfollow a notice; followed notices are listed on the dashboard. */
  toggleFollow: protectedProcedure.input(z.object({ id: z.string() })).mutation(async ({ ctx, input }) => {
    const uid = ctx.session.user.id;
    const c = await ctx.db.concours.findFirst({ where: { id: input.id, published: true }, select: { id: true, followers: { where: { id: uid }, select: { id: true } } } });
    if (!c) throw new TRPCError({ code: "NOT_FOUND" });
    const following = c.followers.length > 0;
    await ctx.db.concours.update({ where: { id: c.id }, data: { followers: following ? { disconnect: { id: uid } } : { connect: { id: uid } } } });
    return { following: !following };
  }),

  // ───────────── Admin ─────────────
  adminList: adminProcedure.query(({ ctx }) =>
    ctx.db.concours.findMany({
      orderBy: [{ examDate: "desc" }, { createdAt: "desc" }],
      include: {
        ministry: { select: { id: true, shortName: true, name: true } },
        grade: { select: { id: true, shortName: true } },
        specialties: { select: { id: true, name: true } },
        _count: { select: { followers: true } },
      },
    }),
  ),
  save: adminProcedure
    .input(
      z.object({
        id: z.string().optional(),
        slug: z.string().trim().min(3).max(60).regex(/^[a-z0-9-]+$/, "حروف لاتينية صغيرة وأرقام و-"),
        title: z.string().trim().min(5).max(200),
        organizer: z.string().trim().max(200).default(""),
        ministryId: z.string(),
        gradeId: z.string().nullable(),
        posts: z.number().int().min(0).max(100_000),
        levels: z.array(levelKey),
        fields: z.array(fieldKey),
        diplomas: z.string().trim().max(2000).default(""),
        maxAge: z.number().int().min(0).max(70),
        deadline: dateOrNull,
        examDate: dateOrNull,
        applyUrl: z.string().trim().url().or(z.literal("")),
        sourceUrl: z.string().trim().url().or(z.literal("")),
        tests: z.string().trim().max(4000).default(""),
        documents: z.string().trim().max(4000).default(""),
        notes: z.string().trim().max(4000).default(""),
        specialtyIds: z.array(z.string()).max(80),
        published: z.boolean(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, specialtyIds, levels, fields, deadline, examDate, ...rest } = input;
      const clash = await ctx.db.concours.findFirst({ where: { slug: rest.slug, NOT: id ? { id } : undefined } });
      if (clash) throw new TRPCError({ code: "CONFLICT", message: "المعرّف مستعمل" });
      const data = { ...rest, levels: levels.join(","), fields: fields.join(","), deadline: toDate(deadline), examDate: toDate(examDate) };
      const specialties = specialtyIds.map((s) => ({ id: s }));
      const saved = id
        ? await ctx.db.concours.update({ where: { id }, data: { ...data, specialties: { set: specialties } } })
        : await ctx.db.concours.create({ data: { ...data, specialties: { connect: specialties } } });
      await syncConcoursPasses();
      return saved;
    }),
  delete: adminProcedure.input(z.string()).mutation(({ ctx, input }) => ctx.db.concours.delete({ where: { id: input } })),
});
