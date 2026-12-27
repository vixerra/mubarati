import { unstable_cache } from "next/cache";

import { CATALOG_TAG } from "~/server/catalog";
import { db } from "~/server/db";

/**
 * Notices imported from emploi-public.ma that are still open (or have no deadline and are recent),
 * except those already turned into a published concours page. Dates come back as strings from the cache.
 */
export const getAnnouncements = unstable_cache(
  async () => {
    const now = new Date();
    return db.announcement.findMany({
      where: {
        visible: true,
        OR: [{ deadline: { gte: now } }, { deadline: null, createdAt: { gte: new Date(now.getTime() - 60 * 86_400_000) } }],
        NOT: { concours: { is: { published: true } } },
      },
      orderBy: [{ deadline: "asc" }, { createdAt: "desc" }],
      take: 300,
      select: { id: true, code: true, title: true, grade: true, specialty: true, organizer: true, logo: true, posts: true, deadline: true, examDate: true, url: true },
    });
  },
  ["announcements-v1"],
  { tags: [CATALOG_TAG], revalidate: 1800 },
);

export type AnnouncementItem = Awaited<ReturnType<typeof getAnnouncements>>[number];
