import { unstable_cache } from "next/cache";

import { concoursStatus, type ConcoursStatus } from "~/lib/concours";
import { CATALOG_TAG } from "~/server/catalog";
import { db } from "~/server/db";

const select = {
  id: true, slug: true, title: true, organizer: true, posts: true, levels: true, fields: true, diplomas: true, maxAge: true,
  deadline: true, examDate: true, applyUrl: true, sourceUrl: true, tests: true, documents: true, notes: true, createdAt: true, updatedAt: true,
  ministry: { select: { slug: true, name: true, shortName: true, icon: true, logo: true } },
  grade: { select: { slug: true, name: true, shortName: true, scale: true } },
  specialties: {
    where: { published: true },
    orderBy: { order: "asc" as const },
    select: { id: true, slug: true, name: true, icon: true, grade: { select: { shortName: true } } },
  },
} as const;

/** Every published notice, cached; dates come back as strings from the cache. */
const cached = unstable_cache(
  () => db.concours.findMany({ where: { published: true, ministry: { published: true } }, select }),
  ["concours-v1"],
  { tags: [CATALOG_TAG], revalidate: 600 },
);

export type ConcoursItem = Awaited<ReturnType<typeof cached>>[number] & { status: ConcoursStatus };

const ORDER: Record<ConcoursStatus, number> = { open: 0, upcoming: 1, past: 2 };
const t = (d: Date | string | null) => (d ? new Date(d).getTime() : Number.MAX_SAFE_INTEGER);

/** Open first (nearest deadline), then upcoming (nearest exam), then past (most recent first). */
export async function getConcours(): Promise<ConcoursItem[]> {
  const rows = await cached();
  const now = Date.now();
  return rows
    .map((c) => ({ ...c, status: concoursStatus(c, now) }))
    .sort((a, b) =>
      ORDER[a.status] - ORDER[b.status] ||
      (a.status === "open" ? t(a.deadline) - t(b.deadline) : a.status === "upcoming" ? t(a.examDate) - t(b.examDate) : t(b.examDate) - t(a.examDate)),
    );
}

export async function getConcoursBySlug(slug: string) {
  return (await getConcours()).find((c) => c.slug === slug) ?? null;
}
