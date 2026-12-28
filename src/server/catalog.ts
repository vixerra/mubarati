import { unstable_cache } from "next/cache";

import { db } from "~/server/db";

/** Cache tag cleared by every admin mutation, so edits show up immediately. */
export const CATALOG_TAG = "catalog";

/**
 * Public catalogue used by the landing page: ministries, grades, specialties and counts.
 * Cached across requests (it changes only when an admin edits content).
 */
export const getCatalog = unstable_cache(
  async () => {
    const [ministries, grades, specialties, questions, lessons] = await Promise.all([
      db.ministry.findMany({ where: { published: true, filieres: { some: { published: true } } }, orderBy: { order: "asc" }, select: { id: true, slug: true, name: true, shortName: true, icon: true, logo: true, description: true } }),
      db.grade.findMany({ where: { published: true }, orderBy: { order: "asc" }, select: { id: true, slug: true, name: true, shortName: true, icon: true, scale: true, diploma: true, description: true } }),
      db.category.findMany({
        where: { published: true, ministry: { published: true }, grade: { published: true } },
        orderBy: { order: "asc" },
        select: {
          slug: true, name: true, icon: true,
          ministry: { select: { slug: true } },
          grade: { select: { slug: true } },
          exams: { where: { published: true }, select: { _count: { select: { questions: true } } } },
        },
      }),
      db.question.count({ where: { exam: { published: true } } }),
      db.lesson.count({ where: { published: true } }),
    ]);
    return { ministries, grades, specialties, questions, lessons };
  },
  ["catalog-v1"],
  { tags: [CATALOG_TAG], revalidate: 600 },
);
