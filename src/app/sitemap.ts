import type { MetadataRoute } from "next";

import { abs } from "~/lib/site";
import { db } from "~/server/db";
import { getCanonicalLessons } from "~/server/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [ministries, grades, tracks, lessons] = await Promise.all([
    db.ministry.findMany({ where: { published: true }, select: { slug: true } }),
    db.grade.findMany({ where: { published: true, specialties: { some: { published: true } } }, select: { slug: true } }),
    db.category.findMany({ where: { published: true, ministry: { published: true }, grade: { published: true } }, select: { slug: true, createdAt: true } }),
    getCanonicalLessons(),
  ]);
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: abs("/ministries"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: abs("/lessons"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: abs("/pricing"), changeFrequency: "monthly", priority: 0.5 },
    ...ministries.map((m) => ({ url: abs(`/ministries/${m.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...grades.map((g) => ({ url: abs(`/grades/${g.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...tracks.map((t) => ({ url: abs(`/tracks/${t.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...lessons.map((l) => ({ url: abs(`/lesson/${l.id}`), lastModified: new Date(l.updatedAt), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
