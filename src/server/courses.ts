import "server-only";

import { lessonStats } from "~/components/lesson-body";
import { db } from "~/server/db";

/**
 * Courses ("مسارات"): each published specialty with lessons is a course, its lessons are the
 * course's modules. Progress is the share of its lessons the student has opened; a lesson read
 * in one course counts in every course that has a lesson of the same title.
 */

export type CourseLesson = { id: string; title: string; isFree: boolean; minutes: number; diagrams: number; tips: number; done: boolean };
export type Course = {
  slug: string;
  name: string;
  description: string;
  icon: string;
  ministry: { slug: string; name: string; shortName: string; icon: string; logo: string };
  grade: { slug: string; name: string; shortName: string };
  lessons: CourseLesson[];
  minutes: number;
  diagrams: number;
  tips: number;
  free: number;
  done: number;
  lastRead: Date | null;
};

/** Titles of the lessons the user has read, with when (newest first). */
export async function readTitles(uid: string | undefined) {
  if (!uid) return new Map<string, Date>();
  const reads = await db.lessonRead.findMany({ where: { userId: uid }, orderBy: { createdAt: "desc" }, select: { createdAt: true, lesson: { select: { title: true } } } });
  const m = new Map<string, Date>();
  for (const r of reads) if (!m.has(r.lesson.title)) m.set(r.lesson.title, r.createdAt);
  return m;
}

export async function getCourses(uid: string | undefined, where: { ministry?: string; slug?: string } = {}) {
  const [cats, read] = await Promise.all([
    db.category.findMany({
      where: {
        published: true,
        ...(where.slug ? { slug: where.slug } : {}),
        ministry: { published: true, ...(where.ministry ? { slug: where.ministry } : {}) },
        grade: { published: true },
        lessons: { some: { published: true } },
      },
      orderBy: [{ ministry: { order: "asc" } }, { grade: { order: "asc" } }, { order: "asc" }],
      select: {
        slug: true, name: true, description: true, icon: true,
        ministry: { select: { slug: true, name: true, shortName: true, icon: true, logo: true } },
        grade: { select: { slug: true, name: true, shortName: true } },
        lessons: { where: { published: true }, orderBy: { order: "asc" }, select: { id: true, title: true, isFree: true, content: true } },
      },
    }),
    readTitles(uid),
  ]);

  return cats.map((c): Course => {
    const lessons = c.lessons.map((l) => {
      const st = lessonStats(l.content);
      return { id: l.id, title: l.title, isFree: l.isFree, minutes: st.minutes, diagrams: st.diagrams, tips: st.tips, done: read.has(l.title) };
    });
    const last = c.lessons.map((l) => read.get(l.title)).filter((d): d is Date => !!d).sort((a, b) => b.getTime() - a.getTime())[0] ?? null;
    return {
      slug: c.slug, name: c.name, description: c.description, icon: c.icon, ministry: c.ministry, grade: c.grade, lessons,
      minutes: lessons.reduce((a, l) => a + l.minutes, 0),
      diagrams: lessons.reduce((a, l) => a + l.diagrams, 0),
      tips: lessons.reduce((a, l) => a + l.tips, 0),
      free: lessons.filter((l) => l.isFree).length,
      done: lessons.filter((l) => l.done).length,
      lastRead: last,
    };
  });
}

/** The next lesson to open in a course: the first unread one, else the first. */
export const nextLesson = (c: Course) => c.lessons.find((l) => !l.done) ?? c.lessons[0]!;

/** "1 س 20 د" / "45 د" */
export function duration(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  return h ? (m ? `${h} س ${m} د` : `${h} س`) : `${m} د`;
}

/** Marks a lesson, and its copies in other courses, as read. */
export async function markRead(uid: string, title: string) {
  const ids = await db.lesson.findMany({ where: { title, published: true }, select: { id: true } });
  await db.lessonRead.createMany({ data: ids.map((l) => ({ userId: uid, lessonId: l.id })), skipDuplicates: true });
}
