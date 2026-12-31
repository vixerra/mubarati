import "server-only";

import { db } from "~/server/db";

const live = () => ({ revoked: false, startsAt: { lte: new Date() }, endsAt: { gt: new Date() } });

/** The user's current full subscription (all specialties), or null. Concours passes are not counted here. */
export async function activeSubscription(userId: string | undefined | null) {
  if (!userId) return null;
  return db.subscription.findFirst({
    where: { userId, ...live(), OR: [{ planId: null }, { plan: { concoursId: null } }] },
    orderBy: { endsAt: "desc" },
    include: { plan: true },
  });
}

/** The user's live concours passes, each with the specialties it opens. */
export async function activePasses(userId: string | undefined | null) {
  if (!userId) return [];
  const subs = await db.subscription.findMany({
    where: { userId, ...live(), plan: { concoursId: { not: null } } },
    orderBy: { endsAt: "desc" },
    include: { plan: { include: { concours: { select: { slug: true, title: true, examDate: true, specialties: { select: { id: true, slug: true } } } } } } },
  });
  return subs.flatMap((s) => (s.plan?.concours ? [{
    id: s.id, endsAt: s.endsAt, plan: s.plan.name,
    concours: { slug: s.plan.concours.slug, title: s.plan.concours.title, examDate: s.plan.concours.examDate },
    categoryIds: s.plan.concours.specialties.map((c) => c.id),
    categorySlugs: s.plan.concours.specialties.map((c) => c.slug),
  }] : []));
}

/** Premium access to one specialty: a full subscription, a pass that covers it, or an admin. */
export async function premiumFor(userId: string | undefined | null, categoryId?: string | null) {
  if (!userId) return false;
  if (await isAdmin(userId)) return true;
  if (await activeSubscription(userId)) return true;
  if (!categoryId) return false;
  return (await activePasses(userId)).some((p) => p.categoryIds.includes(categoryId));
}

/** A specialty whose exams are all free (e.g. a free concours): its full mock exam is free too. */
export async function allExamsFree(categoryId: string) {
  const [all, paid] = await Promise.all([
    db.exam.count({ where: { categoryId, published: true } }),
    db.exam.count({ where: { categoryId, published: true, isFree: false } }),
  ]);
  return all > 0 && paid === 0;
}

/** Unlimited full mock exams: premium access to the specialty, or a specialty that is entirely free. */
export async function mockOpen(userId: string | undefined | null, categoryId: string) {
  if (!userId) return false;
  return (await allExamsFree(categoryId)) || premiumFor(userId, categoryId);
}

export async function isAdmin(userId: string | undefined | null) {
  if (!userId) return false;
  const u = await db.user.findUnique({ where: { id: userId }, select: { role: true, banned: true } });
  return !!u && !u.banned && u.role === "ADMIN";
}

/** Free content is open to everyone; the rest needs a subscription, or a pass covering its specialty (admins always pass). */
export async function canAccess(userId: string | undefined | null, isFree: boolean, categoryId?: string | null) {
  if (isFree) return true;
  return premiumFor(userId, categoryId);
}

/** End of a pass: the day after the written exam (or the plan's duration when the date is unknown or past). */
export function passEnd(examDate: Date | null | undefined, durationDays: number, from = new Date()) {
  if (examDate && examDate.getTime() > from.getTime()) {
    const end = new Date(examDate);
    end.setUTCHours(23, 59, 59, 0);
    return new Date(end.getTime() + 86_400_000);
  }
  return new Date(from.getTime() + Math.max(1, durationDays) * 86_400_000);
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
