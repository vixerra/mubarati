import type { PrismaClient } from "../../generated/prisma";
import { type Phase } from "~/lib/plan-phases";
import { dayKey, MASTERED_BOX } from "~/server/study";

export { PHASES, type Phase } from "~/lib/plan-phases";

/**
 * Personalised revision plan: computed from the goal (specialty + exam date), the scores per topic,
 * the lessons already read and the review deck. Nothing is stored except the ticks (PlanCheck).
 */

const DAY = 86_400_000;
export type TaskKind = "diagnostic" | "lesson" | "exam" | "review" | "mock" | "written" | "oral" | "national";
export type PlanTask = { key: string; kind: TaskKind; title: string; detail: string; href: string; minutes: number; done: boolean; auto: boolean };

const dayOf = (offset: number) => dayKey(new Date(Date.now() + offset * DAY));
/** 0 = Sunday … 6 = Saturday, Morocco time */
const weekday = (key: string) => new Date(`${key}T12:00:00Z`).getUTCDay();

export async function buildPlan(db: PrismaClient, userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { goalDate: true, goalCategory: { select: { id: true, slug: true, name: true, ministryId: true, ministry: { select: { shortName: true, name: true } }, grade: { select: { shortName: true } } } } },
  });
  const cat = user?.goalCategory;
  if (!cat) return { ready: false as const };

  const today = dayKey();
  const rawDays = user.goalDate ? Math.round((new Date(`${dayKey(user.goalDate)}T12:00:00Z`).getTime() - new Date(`${today}T12:00:00Z`).getTime()) / DAY) : null;
  // A past date no longer drives the plan: the student is asked to update it
  const goalPassed = rawDays !== null && rawDays < 0;
  const examDay = rawDays === 0;
  const daysLeft = rawDays === null || goalPassed ? null : rawDays;
  const phase: Phase = daysLeft === null ? "learn" : daysLeft <= 14 ? "final" : daysLeft <= 35 ? "consolidate" : "learn";

  const [exams, lessons, attempts, mocks, checks, due, written, upcomingSession] = await Promise.all([
    db.exam.findMany({ where: { categoryId: cat.id, published: true }, orderBy: [{ isCommon: "asc" }, { order: "asc" }], select: { id: true, title: true, isCommon: true, durationMin: true } }),
    db.lesson.findMany({ where: { categoryId: cat.id, published: true }, orderBy: { order: "asc" }, select: { id: true, title: true } }),
    db.attempt.findMany({ where: { userId, exam: { categoryId: cat.id } }, select: { examId: true, score: true, createdAt: true } }),
    db.mockAttempt.findMany({ where: { userId, categoryId: cat.id, submittedAt: { not: null } }, orderBy: { submittedAt: "desc" }, select: { kind: true, score: true, submittedAt: true, breakdown: true } }),
    db.planCheck.findMany({ where: { userId }, select: { day: true, key: true } }),
    db.reviewItem.count({ where: { userId, box: { lt: MASTERED_BOX }, dueAt: { lte: new Date() } } }),
    db.writtenTask.findMany({
      where: { published: true, OR: [{ categoryId: cat.id }, { categoryId: null, ministryId: cat.ministryId }, { categoryId: null, ministryId: null }] },
      orderBy: { order: "asc" },
      select: { id: true, title: true, durationMin: true, attempts: { where: { userId }, select: { id: true }, take: 1 } },
    }),
    db.mockSession.findFirst({
      where: { published: true, endsAt: { gte: new Date() }, specialties: { some: { id: cat.id } } },
      orderBy: { startsAt: "asc" },
      select: { slug: true, title: true, startsAt: true },
    }),
  ]);

  // Mastery per topic: best exam score, or the topic's share in the last mock exam
  const best = new Map<string, number>();
  for (const a of attempts) best.set(a.examId, Math.max(best.get(a.examId) ?? 0, a.score));
  for (const m of mocks.slice(0, 3)) {
    try {
      const b = JSON.parse(m.breakdown) as { topics?: { examId: string; correct: number; total: number }[] };
      for (const t of b.topics ?? []) if (t.total >= 3 && !best.has(t.examId)) best.set(t.examId, Math.round((t.correct / t.total) * 200) / 10);
    } catch {}
  }
  const mastery = exams.map((e) => ({ ...e, score: best.get(e.id) ?? null }));
  // Weakest first: never tried, then lowest score
  const weakQueue = [...mastery].sort((a, b) => (a.score ?? -1) - (b.score ?? -1));

  const checked = new Set(checks.map((c) => `${c.day}|${c.key}`));
  // Lessons ticked before today leave the queue (today's tick keeps today's task in place)
  const lessonDone = new Set(checks.filter((c) => c.key.startsWith("lesson:") && c.day < today).map((c) => c.key.slice(7)));
  const lessonsRead = new Set(checks.filter((c) => c.key.startsWith("lesson:")).map((c) => c.key.slice(7)));
  const unread = lessons.filter((l) => !lessonDone.has(l.id));
  const writtenTodo = written.filter((w) => !w.attempts.length);
  const hasDiagnostic = mocks.some((m) => m.kind === "diagnostic") || attempts.length > 0;

  // Activity of today (auto-ticks)
  const examToday = new Set(attempts.filter((a) => dayKey(a.createdAt) === today).map((a) => a.examId));
  const mockToday = mocks.some((m) => m.submittedAt && dayKey(m.submittedAt) === today && m.kind !== "diagnostic");
  const writtenToday = await db.writtenAttempt.count({ where: { userId, createdAt: { gte: new Date(`${today}T00:00:00+01:00`) } } });

  const tasksFor = (offset: number): PlanTask[] => {
    const key = dayOf(offset);
    const wd = weekday(key);
    const isToday = offset === 0;
    const out: Omit<PlanTask, "done">[] = [];
    if (!hasDiagnostic && offset === 0) {
      out.push({ key: "diagnostic", kind: "diagnostic", title: "اختبار تشخيصي", detail: "20 سؤالا في 20 دقيقة لمعرفة مستواك في كل محور", href: `/training/mock/${cat.slug}?kind=diagnostic`, minutes: 20, auto: true });
    }
    const left = daysLeft ?? 999;
    if (upcomingSession && dayKey(upcomingSession.startsAt) === key) {
      out.push({ key: `national:${upcomingSession.slug}`, kind: "national", title: upcomingSession.title, detail: "المباراة البيضاء الوطنية: نفس الامتحان لكل المترشحين وترتيب وطني", href: `/training/national/${upcomingSession.slug}`, minutes: 90, auto: false });
    }
    const mockDay = phase === "final" ? offset % 2 === 0 : phase === "consolidate" ? wd === 6 || wd === 3 : wd === 6;
    if (mockDay && left > 0) {
      out.push({ key: "mock", kind: "mock", title: "امتحان أبيض كامل", detail: "الامتحان المشترك + التخصص، 60 سؤالا في 90 دقيقة، في ظروف حقيقية", href: `/training/mock/${cat.slug}`, minutes: 90, auto: true });
    }
    if (phase !== "final" || !mockDay) {
      // A lesson (learning phase: every day; then every other day)
      if (unread.length && (phase === "learn" || offset % 2 === 1)) {
        const l = unread[(offset + (phase === "learn" ? 0 : 1)) % unread.length]!;
        out.push({ key: `lesson:${l.id}`, kind: "lesson", title: `درس: ${l.title}`, detail: "اقرأ الملخص ودوّن النقاط التي تجهلها", href: `/lesson/${l.id}`, minutes: 20, auto: false });
      }
      // One exam on the weakest topics, rotating
      if (weakQueue.length && !mockDay) {
        const e = weakQueue[offset % Math.min(weakQueue.length, phase === "final" ? 3 : 4)]!;
        out.push({
          key: `exam:${e.id}`, kind: "exam", title: `امتحان: ${e.title}`,
          detail: e.score === null ? "محور لم تجربه بعد" : `أفضل نقطة لك ${e.score}/20${e.score < 12 ? " — محور ضعيف" : ""}`,
          href: `/exam/${e.id}`, minutes: Math.max(10, e.durationMin), auto: true,
        });
      }
    }
    if (isToday ? due > 0 : true) {
      out.push({ key: "review", kind: "review", title: "مراجعة أخطائي", detail: isToday ? `${due} سؤالا ينتظر المراجعة` : "الأسئلة التي أخطأت فيها تعود في وقتها", href: "/review", minutes: 10, auto: false });
    }
    const writtenDay = phase === "learn" ? wd === 3 : phase === "consolidate" ? wd === 1 || wd === 4 : wd === 2;
    if (writtenDay && writtenTodo.length) {
      const w = writtenTodo[Math.floor(Math.max(offset, 0) / 7) % writtenTodo.length]!;
      out.push({ key: `written:${w.id}`, kind: "written", title: `الكتابي: ${w.title}`, detail: "حرر الجواب في الوقت المحدد ثم قيّمه بشبكة التصحيح", href: `/training/written/${w.id}`, minutes: w.durationMin, auto: true });
    }
    const oralDay = phase === "final" ? true : phase === "consolidate" ? wd === 5 : false;
    if (oralDay) {
      out.push({ key: "oral", kind: "oral", title: "تدريب على الشفوي", detail: "5 أسئلة للجنة بالتوقيت، وسجّل جوابك لتسمعه", href: "/training/oral", minutes: 20, auto: false });
    }
    return out.map((t) => {
      const auto =
        isToday &&
        ((t.kind === "exam" && examToday.has(t.key.slice(5))) || (t.kind === "mock" && mockToday) || (t.kind === "written" && writtenToday > 0) || (t.kind === "diagnostic" && hasDiagnostic));
      const manual = checked.has(`${key}|${t.key}`);
      return { ...t, done: auto || manual };
    });
  };

  const todayTasks = tasksFor(0);
  const week = Array.from({ length: 7 }, (_, i) => ({ day: dayOf(i + 1), tasks: tasksFor(i + 1) })).filter((d) => daysLeft === null || d.day <= dayOf(daysLeft));
  const tried = mastery.filter((m) => m.score !== null);
  const avg = tried.length ? Math.round((tried.reduce((a, m) => a + m.score!, 0) / tried.length) * 10) / 10 : null;
  const lastMock = mocks.find((m) => m.kind !== "diagnostic") ?? null;

  return {
    ready: true as const,
    category: { id: cat.id, slug: cat.slug, name: cat.name, ministry: cat.ministry.shortName || cat.ministry.name, grade: cat.grade.shortName },
    goalDate: user.goalDate,
    daysLeft,
    goalPassed,
    examDay,
    phase,
    today: todayTasks,
    week,
    mastery,
    avg,
    lessons: { total: lessons.length, read: lessons.filter((l) => lessonsRead.has(l.id)).length },
    lastMock: lastMock ? { score: lastMock.score, at: lastMock.submittedAt } : null,
    mocks: mocks.filter((m) => m.kind !== "diagnostic").length,
    due,
    upcomingSession,
  };
}

export type Plan = Extract<Awaited<ReturnType<typeof buildPlan>>, { ready: true }>;
