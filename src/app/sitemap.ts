import type { MetadataRoute } from "next";

import { abs } from "~/lib/site";
import { db } from "~/server/db";
import { getConcours } from "~/server/concours";
import { getCanonicalLessons } from "~/server/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [ministries, grades, tracks, lessons, concours, sessions, written] = await Promise.all([
    db.ministry.findMany({ where: { published: true, filieres: { some: { published: true } } }, select: { slug: true } }),
    db.grade.findMany({ where: { published: true, specialties: { some: { published: true } } }, select: { slug: true } }),
    db.category.findMany({ where: { published: true, ministry: { published: true }, grade: { published: true } }, select: { slug: true, createdAt: true, _count: { select: { lessons: { where: { published: true } } } } } }),
    getCanonicalLessons(),
    getConcours(),
    db.mockSession.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
    db.writtenTask.findMany({ where: { published: true }, select: { id: true, updatedAt: true } }),
  ]);
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: abs("/concours"), lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: abs("/ministries"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: abs("/lessons"), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: abs("/training"), lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: abs("/training/national"), lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: abs("/training/written"), lastModified: now, changeFrequency: "weekly", priority: 0.75 },
    { url: abs("/training/oral"), lastModified: now, changeFrequency: "monthly", priority: 0.75 },
    ...sessions.map((x) => ({ url: abs(`/training/national/${x.slug}`), lastModified: x.updatedAt, changeFrequency: "daily" as const, priority: 0.8 })),
    ...written.map((x) => ({ url: abs(`/training/written/${x.id}`), lastModified: x.updatedAt, changeFrequency: "monthly" as const, priority: 0.5 })),
    { url: abs("/pricing"), changeFrequency: "monthly", priority: 0.5 },
    { url: abs("/about"), changeFrequency: "yearly", priority: 0.3 },
    { url: abs("/contact"), changeFrequency: "yearly", priority: 0.3 },
    ...ministries.map((m) => ({ url: abs(`/ministries/${m.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.9 })),
    ...grades.map((g) => ({ url: abs(`/grades/${g.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...tracks.map((t) => ({ url: abs(`/tracks/${t.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...tracks.filter((t) => t._count.lessons > 0).map((t) => ({ url: abs(`/lessons/${t.slug}`), lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...concours.map((c) => ({ url: abs(`/concours/${c.slug}`), lastModified: new Date(c.updatedAt), changeFrequency: "weekly" as const, priority: c.status === "past" ? 0.4 : 0.9 })),
    ...lessons.map((l) => ({ url: abs(`/lesson/${l.id}`), lastModified: new Date(l.updatedAt), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
