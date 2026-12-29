import { adminRouter } from "~/server/api/routers/admin";
import { announcementsRouter } from "~/server/api/routers/announcements";
import { concoursRouter } from "~/server/api/routers/concours";
import { authRouter, billingRouter, examRouter, reportRouter } from "~/server/api/routers/student";
import { studyRouter } from "~/server/api/routers/study";
import { trainingRouter } from "~/server/api/routers/training";
import { trainingAdminRouter } from "~/server/api/routers/training-admin";
import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";

export const appRouter = createTRPCRouter({
  auth: authRouter,
  exam: examRouter,
  billing: billingRouter,
  report: reportRouter,
  study: studyRouter,
  training: trainingRouter,
  trainingAdmin: trainingAdminRouter,
  concours: concoursRouter,
  announcements: announcementsRouter,
  admin: adminRouter,
});

export type AppRouter = typeof appRouter;

export const createCaller = createCallerFactory(appRouter);
