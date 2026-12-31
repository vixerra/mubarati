import { ArrowLeft, BookOpen, Brain, ChevronLeft, ClipboardList, Flame, Play, Target, Timer } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { ConcoursRows } from "~/components/concours-strip";
import { ButtonLink, Card } from "~/components/ui";
import { cn } from "~/lib/utils";
import { activeSubscription } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { getConcours } from "~/server/concours";
import { eligibility } from "~/lib/concours";
import { MASTERED_BOX, streakFrom } from "~/server/study";
import { Chip, SectionHead } from "../account/parts";
import { DailyQuestion } from "./daily-question";
import { GoalCard, type GoalProps } from "./goal-card";

export const metadata = { title: "الرئيسية", robots: { index: false, follow: false } };

const TZ = "Africa/Casablanca";
const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD
const round1 = (n: number) => Math.round(n * 10) / 10;
const ORAL = 12; // usual minimum written mark to reach the oral

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard");
  const uid = session.user.id;

  const today0 = new Date();
  const [sub, attempts, me, studyDays, reviewDue, reviewLearning, dailyToday, categories, allConcours] = await Promise.all([
    activeSubscription(uid),
    db.attempt.findMany({
      where: { userId: uid },
      orderBy: { createdAt: "desc" },
      include: {
        exam: {
          select: {
            id: true, title: true, lang: true, durationMin: true,
            category: { select: { id: true, slug: true, name: true, icon: true, ministry: { select: { shortName: true, icon: true, logo: true } }, grade: { select: { shortName: true } } } },
          },
        },
      },
    }),
    db.user.findUnique({
      where: { id: uid },
      select: {
        goalDate: true, goalCategory: { select: { id: true, name: true, slug: true, ministry: { select: { shortName: true } } } },
        eligLevel: true, eligField: true, birthYear: true, followedConcours: { select: { id: true } },
      },
    }),
    db.studyDay.findMany({ where: { userId: uid }, select: { day: true } }),
    db.reviewItem.count({ where: { userId: uid, box: { lt: MASTERED_BOX }, dueAt: { lte: today0 } } }),
    db.reviewItem.count({ where: { userId: uid, box: { lt: MASTERED_BOX } } }),
    db.dailyAnswer.findUnique({ where: { userId_day: { userId: uid, day: dayKey(today0) } } }),
    db.category.findMany({
      where: { published: true, ministry: { published: true } },
      orderBy: [{ ministry: { order: "asc" } }, { grade: { order: "asc" } }, { order: "asc" }],
      select: { id: true, name: true, ministry: { select: { shortName: true } }, grade: { select: { shortName: true } } },
    }),
    getConcours(),
  ]);

  // ───────── Figures ─────────
  const best = new Map<string, { score: number; exam: (typeof attempts)[number]["exam"] }>();
  for (const a of attempts) {
    const b = best.get(a.examId);
    best.set(a.examId, { score: Math.max(b?.score ?? 0, a.score), exam: a.exam });
  }
  const today = new Date();
  // Any study counts for the streak: exams, error review, question of the day
  const studied = new Set([...attempts.map((a) => dayKey(a.createdAt)), ...studyDays.map((d) => d.day)]);
  const streak = streakFrom(studied);
  const specMap = new Set(attempts.map((a) => a.exam.category.id));

  // Next exam: first unattempted exam of the latest specialty, else the weakest one; for newcomers, free exams
  const lastCat = attempts[0]?.exam.category;
  const next = lastCat
    ? (await db.exam.findFirst({ where: { categoryId: lastCat.id, published: true, id: { notIn: [...best.keys()] } }, orderBy: { order: "asc" }, select: { id: true, title: true, durationMin: true } }))
    : null;
  const toReview = [...best.values()].filter((b) => b.score < ORAL).sort((a, b) => a.score - b.score).slice(0, 4);
    const recommended = next ?? (toReview[0] ? { id: toReview[0].exam.id, title: toReview[0].exam.title, durationMin: toReview[0].exam.durationMin } : null);

  // ───────── "Mon concours" ─────────
  const todayK = dayKey(today);
  const goalCat = me?.goalCategory ?? null;
  const goalKey = me?.goalDate ? dayKey(me.goalDate) : null;
  const goalDaysLeft = goalKey ? Math.round((Date.parse(goalKey) - Date.parse(todayK)) / 86_400_000) : null;
  let progress: GoalProps["progress"] = null;
  let goalNext: { id: string; title: string } | null = null;
  if (goalCat) {
    const [total, firstNew] = await Promise.all([
      db.exam.count({ where: { categoryId: goalCat.id, published: true } }),
      db.exam.findFirst({ where: { categoryId: goalCat.id, published: true, id: { notIn: [...best.keys()] } }, orderBy: { order: "asc" }, select: { id: true, title: true } }),
    ]);
    const mine = [...best.values()].filter((b) => b.exam.category.id === goalCat.id);
    progress = { done: mine.length, total, mean: mine.length ? round1(mine.reduce((s, b) => s + b.score, 0) / mine.length) : null };
    const weakest = mine.sort((a, b) => a.score - b.score)[0];
    goalNext = firstNew ?? (weakest ? { id: weakest.exam.id, title: weakest.exam.title } : null);
  }
  const pace = progress && goalDaysLeft && goalDaysLeft > 0 ? Math.ceil((progress.total - progress.done) / Math.max(1, goalDaysLeft / 7)) : null;
  const examToday = attempts.some((a) => dayKey(a.createdAt) === todayK);
  const todayExam = goalNext ?? recommended;
  const tasks: GoalProps["tasks"] = [
    { label: "سؤال اليوم", hint: dailyToday ? (dailyToday.correct ? "أجبت بشكل صحيح" : "أجبت، راجع التصحيح") : "دقيقة واحدة لتبدأ يومك", done: !!dailyToday, href: "#daily" },
    {
      label: reviewDue ? `راجع أخطاءك (${reviewDue})` : "راجع أخطاءك",
      hint: reviewDue ? `${reviewDue} سؤالا حان وقت مراجعته` : reviewLearning ? "لا شيء مستحق الآن" : "تُضاف أخطاؤك هنا تلقائيا بعد كل امتحان",
      done: reviewDue === 0,
      href: "/review",
    },
    { label: "امتحان اليوم", hint: examToday ? "أنجزت امتحانا اليوم" : (todayExam?.title ?? "اختر امتحانا من تخصصك"), done: examToday, href: todayExam ? `/exam/${todayExam.id}` : "/ministries" },
  ];
  const goalProps: GoalProps = {
    goal: { date: goalKey, daysLeft: goalDaysLeft, category: goalCat ? { id: goalCat.id, name: goalCat.name, slug: goalCat.slug, ministry: goalCat.ministry.shortName } : null },
    progress,
    pace,
    tasks,
    categories: categories.map((c) => ({ id: c.id, name: c.name, ministry: c.ministry.shortName, grade: c.grade.shortName })),
  };
  // ───────── My concours: followed, matching the eligibility profile, or in the specialties worked on ─────────
  const profile = { level: me?.eligLevel ?? "", field: me?.eligField ?? "", birthYear: me?.birthYear ?? null };
  const hasProfile = !!(profile.level || profile.field || profile.birthYear);
  const followed = new Set(me?.followedConcours.map((f) => f.id));
  const workedOn = new Set([...specMap, ...(goalCat ? [goalCat.id] : [])]);
  const myConcours = allConcours
    .filter((c) => c.status !== "past")
    .filter((c) => followed.has(c.id) || (hasProfile && eligibility(c, profile).ok === "yes") || c.specialties.some((s) => workedOn.has(s.id)))
    .slice(0, 5);
  const newConcours = myConcours.filter((c) => Date.now() - new Date(c.createdAt).getTime() < 7 * 86_400_000).length;

  // Lesson to pick up: the next unread one of my specialty, else the last one read
  const prepCat = goalCat ?? attempts[0]?.exam.category ?? null;
  const lessonNext = prepCat
    ? await db.lesson.findFirst({ where: { categoryId: prepCat.id, published: true, reads: { none: { userId: uid } } }, orderBy: { order: "asc" }, select: { id: true, title: true } })
    : null;
  const lessonGo = lessonNext ?? (await db.lessonRead.findFirst({ where: { userId: uid }, orderBy: { createdAt: "desc" }, select: { lesson: { select: { id: true, title: true } } } }))?.lesson ?? null;

  const firstName = (session.user.name ?? "").split(" ")[0] || "طالب";
  const hour = Number(new Date().toLocaleString("en-US", { timeZone: TZ, hour: "numeric", hourCycle: "h23" }));
  const greeting = hour < 12 ? "صباح الخير" : hour < 18 ? "مساء الخير" : "مساء النور";
  const goalPct = progress && progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
  const prepHref = prepCat ? `/tracks/${prepCat.slug}` : "/ministries";
  const tiles = [
    { href: prepCat ? `/tracks/${prepCat.slug}?tab=lessons` : "/lessons", label: "الدروس", icon: <BookOpen className="size-6" />, count: 0 },
    { href: prepHref, label: "التمارين", icon: <ClipboardList className="size-6" />, count: 0 },
    { href: "/review", label: "أخطائي", icon: <Brain className="size-6" />, count: reviewDue },
    { href: prepCat ? `/training/mock/${prepCat.slug}` : "/training", label: "امتحان أبيض", icon: <Timer className="size-6" />, count: 0 },
  ];
  const mission = todayExam ?? recommended;

  return (
    <div className="mx-auto max-w-5xl space-y-5 px-4 py-6 pb-24 sm:py-10">
      {/* ───────── Greeting ───────── */}
      <div className="fade-up flex items-end justify-between gap-3">
        <div>
          <p className="text-muted">{greeting}</p>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{firstName}</h1>
        </div>
        {streak > 0 && <Chip className="bg-amber-50 text-amber-700"><Flame className="size-4" /><b className="tabular-nums">{streak}</b> {streak === 1 ? "يوم" : streak === 2 ? "يومان" : "أيام"}</Chip>}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* ───────── My competition: countdown + progress ───────── */}
        {goalCat ? (
          <Link href={`/tracks/${goalCat.slug}`} className="fade-up flex flex-col justify-between gap-4 rounded-3xl bg-brand-600 p-5 text-white sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm text-white/80">مباراتي</p>
                <p className="truncate text-lg font-bold">{goalCat.name}</p>
                <p className="text-sm text-white/80">{goalCat.ministry.shortName}</p>
              </div>
              {goalDaysLeft !== null && goalDaysLeft >= 0 && (
                <span className="shrink-0 rounded-2xl bg-white/15 px-3 py-1.5 text-center">
                  <span className="block text-2xl leading-tight font-bold tabular-nums">{goalDaysLeft}</span>
                  <span className="text-xs">{goalDaysLeft === 0 ? "اليوم" : "يوم"}</span>
                </span>
              )}
            </div>
            {progress && (
              <div>
                <div className="flex justify-between text-sm text-white/85"><span>تقدمي: {progress.done} من {progress.total} امتحان</span><span className="tabular-nums">{goalPct}%</span></div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/25"><div className="h-full rounded-full bg-white" style={{ width: `${goalPct}%` }} /></div>
              </div>
            )}
          </Link>
        ) : (
          <Link href="/ministries" className="fade-up flex items-center gap-4 rounded-3xl bg-brand-600 p-5 text-white sm:p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/15"><Target className="size-6" /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-bold">اختر مباراتك</span>
              <span className="text-white/80">وزارتك ثم تخصصك، ونرتب لك كل شيء.</span>
            </span>
            <ArrowLeft className="size-5 shrink-0" />
          </Link>
        )}

        {/* ───────── Today's mission ───────── */}
        <Card className="fade-up delay-1 flex flex-col gap-2 p-5 sm:p-6">
          <p className="flex items-center gap-1.5 text-sm font-semibold text-brand-700"><Play className="size-4" />مهمة اليوم</p>
          {mission ? (
            <>
              <p className="line-clamp-2 text-xl leading-snug font-bold" dir="auto">{mission.title}</p>
              <p className="text-sm text-muted">أسئلة جديدة · تصحيح فوري</p>
              <ButtonLink href={`/exam/${mission.id}`} size="lg" className="mt-2 w-full bg-ink hover:bg-ink/90">ابدأ الآن<ArrowLeft className="size-5" /></ButtonLink>
            </>
          ) : (
            <>
              <p className="text-xl font-bold">أول امتحان مجاني</p>
              <p className="text-sm text-muted">اختر تخصصك وابدأ في دقيقة.</p>
              <ButtonLink href="/ministries" size="lg" className="mt-2 w-full bg-ink hover:bg-ink/90">ابدأ هنا<ArrowLeft className="size-5" /></ButtonLink>
            </>
          )}
        </Card>
      </div>

      {/* ───────── Pick up a lesson ───────── */}
      {lessonGo && (
        <Link href={`/lesson/${lessonGo.id}`} className="lift flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600"><BookOpen className="size-5" /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm text-muted">{lessonNext ? "الدرس التالي" : "تابع من حيث توقفت"}</span>
            <span className="block truncate font-semibold" dir="auto">{lessonGo.title}</span>
          </span>
          <ChevronLeft className="size-5 text-muted" />
        </Link>
      )}

      {/* ───────── Four shortcuts ───────── */}
      <nav aria-label="وصول سريع" className="grid grid-cols-4 gap-2 sm:gap-3">
        {tiles.map((t) => (
          <Link key={t.label} href={t.href} className="lift relative flex flex-col items-center gap-2 rounded-2xl border border-line bg-white px-1 py-4 text-center">
            <span className="text-brand-600">{t.icon}</span>
            <span className="text-sm font-medium">{t.label}</span>
            {!!t.count && <span className="absolute top-2 end-2 min-w-5 rounded-full bg-rose-600 px-1 text-center text-[11px] leading-5 font-bold text-white tabular-nums">{t.count}</span>}
          </Link>
        ))}
      </nav>

      {/* ───────── Below: today's list, the question of the day, my competitions ───────── */}
      <div className="pt-3"><GoalCard {...goalProps} /></div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div id="daily" className="scroll-mt-24"><DailyQuestion /></div>
        <Card className="p-5">
          <SectionHead
            title="مبارياتي"
            text={newConcours ? `${newConcours} ${newConcours === 1 ? "مباراة جديدة" : "مباريات جديدة"} هذا الأسبوع` : undefined}
            action={<Link href="/concours" className="text-[15px] font-medium text-brand-600 hover:underline">الكل</Link>}
          />
          {myConcours.length ? (
            <ConcoursRows items={myConcours.slice(0, 3)} />
          ) : (
            <div className={cn("flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-subtle p-4")}>
              <p className="text-muted">{hasProfile ? "لا مباراة قادمة تناسبك الآن." : "أدخل شهادتك لنعرض لك مبارياتك."}</p>
              <ButtonLink href="/concours" size="sm">{hasProfile ? "تصفح المباريات" : "اختبار الأهلية"}</ButtonLink>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
