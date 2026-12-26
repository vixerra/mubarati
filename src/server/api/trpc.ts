import { initTRPC, TRPCError } from "@trpc/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { CATALOG_TAG } from "~/server/catalog";
import superjson from "superjson";
import { ZodError } from "zod";

import { auth } from "~/server/auth";
import { db } from "~/server/db";

export const createTRPCContext = async (opts: { headers: Headers }) => {
  const session = await auth();
  return { db, session, ...opts };
};

const t = initTRPC.context<typeof createTRPCContext>().create({
  transformer: superjson,
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        zodError: error.cause instanceof ZodError ? error.cause.flatten() : null,
      },
    };
  },
});

export const createCallerFactory = t.createCallerFactory;
export const createTRPCRouter = t.router;

export const publicProcedure = t.procedure;

export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.session?.user?.id) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({ ctx: { session: { ...ctx.session, user: ctx.session.user } } });
});

/**
 * Re-checks the role in the database on every call, so a demoted or banned admin
 * loses access at once even while their session token is still valid.
 */
export const adminProcedure = protectedProcedure.use(async ({ ctx, next, type }) => {
  const user = await ctx.db.user.findUnique({
    where: { id: ctx.session.user.id },
    select: { role: true, banned: true },
  });
  if (!user || user.banned || user.role !== "ADMIN") {
    throw new TRPCError({ code: "FORBIDDEN" });
  }
  const result = await next();
  // Any successful admin change may touch the public catalogue: drop its cache
  // Admin changes show up at once: drop the cached catalogue and the pre-rendered pages
  if (type === "mutation" && result.ok) {
    revalidateTag(CATALOG_TAG);
    revalidatePath("/", "layout");
  }
  return result;
});
