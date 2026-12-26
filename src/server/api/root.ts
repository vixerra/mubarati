import { adminRouter } from "~/server/api/routers/admin";
import { authRouter, billingRouter, examRouter } from "~/server/api/routers/student";
import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  exam: examRouter,
  billing: billingRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
