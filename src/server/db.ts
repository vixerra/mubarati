import { env } from "~/env";
import { PrismaClient } from "../../generated/prisma";

/**
 * Neon suspends an idle database and takes a few seconds to wake it, longer than Prisma's
 * default 5 s connect timeout: the first request after a quiet period would fail. Give it 20 s.
 */
function withWakeTimeout(url: string) {
  if (!url.startsWith("postgres") || /[?&]connect_timeout=/.test(url)) return url;
  return `${url}${url.includes("?") ? "&" : "?"}connect_timeout=20`;
}

const createPrismaClient = () =>
  new PrismaClient({
    datasourceUrl: withWakeTimeout(env.DATABASE_URL),
    log:
      env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

const globalForPrisma = globalThis as unknown as {
  prisma: ReturnType<typeof createPrismaClient> | undefined;
};

export const db = globalForPrisma.prisma ?? createPrismaClient();

if (env.NODE_ENV !== "production") globalForPrisma.prisma = db;
