import "server-only";

import { db } from "~/server/db";

/** The user's current subscription, or null. */
export async function activeSubscription(userId: string | undefined | null) {
  if (!userId) return null;
  return db.subscription.findFirst({
    where: { userId, revoked: false, startsAt: { lte: new Date() }, endsAt: { gt: new Date() } },
    orderBy: { endsAt: "desc" },
    include: { plan: true },
  });
}

export async function isAdmin(userId: string | undefined | null) {
  if (!userId) return false;
  const u = await db.user.findUnique({ where: { id: userId }, select: { role: true, banned: true } });
  return !!u && !u.banned && u.role === "ADMIN";
}

/** Free content is open to everyone; the rest needs a subscription (admins always pass). */
export async function canAccess(userId: string | undefined | null, isFree: boolean) {
  if (isFree) return true;
  if (await isAdmin(userId)) return true;
  return !!(await activeSubscription(userId));
}

export const parseOptions = (s: string): string[] => {
  try {
    const v: unknown = JSON.parse(s);
    return Array.isArray(v) ? v.map(String) : [];
  } catch {
    return [];
  }
};

/** Score out of 20, one decimal. */
export const to20 = (correct: number, total: number) =>
  total ? Math.round((correct / total) * 200) / 10 : 0;
