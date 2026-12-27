import { unstable_cache } from "next/cache";

import { CATALOG_TAG } from "~/server/catalog";
import { db } from "~/server/db";

/**
 * Lessons are copied into every specialty that uses them. Search engines should index one copy:
 * the oldest published lesson with the same title is the canonical one.
 */
export const getCanonicalLessons = unstable_cache(
  async () => {
    const all = await db.lesson.findMany({
      where: { published: true, category: { published: true, ministry: { published: true } } },
      orderBy: [{ createdAt: "asc" }, { id: "asc" }],
      select: { id: true, title: true, updatedAt: true },
    });
    const byTitle = new Map<string, { id: string; updatedAt: Date }>();
    for (const l of all) if (!byTitle.has(l.title)) byTitle.set(l.title, { id: l.id, updatedAt: l.updatedAt });
    return [...byTitle.entries()].map(([title, v]) => ({ title, id: v.id, updatedAt: v.updatedAt.toISOString() }));
  },
  ["seo-canonical-lessons-v1"],
  { tags: [CATALOG_TAG], revalidate: 3600 },
);

export async function canonicalLessonId(title: string, fallback: string) {
  const list = await getCanonicalLessons();
  return list.find((l) => l.title === title)?.id ?? fallback;
}
