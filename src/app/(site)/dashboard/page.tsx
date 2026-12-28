import {
  ArrowLeft, BadgeCheck, BookOpen, Brain, CalendarRange, CheckCircle2, ChevronDown, ClipboardList, Crown, Flag, Flame, Lock, Medal, Mic, Play, Sparkles, Star, Sun, Target, Timer, TrendingDown, TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { ConcoursRows } from "~/components/concours-strip";
import { MinistryMark } from "~/components/ministry-mark";
import { Badge, ButtonLink, Card } from "~/components/ui";
import { TrackIcon } from "~/lib/icons";
import { cn, daysLeft, fmtDate, fmtDateTime, scoreTone } from "~/lib/utils";
import { activeSubscription } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { getConcours } from "~/server/concours";
import { eligibility } from "~/lib/concours";
import { badges as badgeList, bestStreakFrom, MASTERED_BOX, streakFrom } from "~/server/study";
import { DailyQuestion } from "./daily-question";
import { GoalCard, type GoalProps } from "./goal-card";

export const metadata = { title: "لوحة التحكم", robots: { index: false, follow: false } };

const TZ = "Africa/Casablanca";
const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD
const round1 = (n: number) => Math.round(n * 10) / 10;
const ORAL = 12; // usual minimum written mark to reach the oral

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/dashboard");
  const uid = session.user.id;

  const today0 = new Date();
  const [sub, attempts, me, studyDays, reviewDue, reviewLearning, reviewMastered, dailyToday, dailyRight, categories, allConcours] = await Promise.all([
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
    db.reviewItem.count({ where: { userId: uid, box: MASTERED_BOX } }),
    db.dailyAnswer.findUnique({ where: { userId_day: { userId: uid, day: dayKey(today0) } } }),
    db.dailyAnswer.count({ where: { userId: uid, correct: true } }),
    db.category.findMany({
      where: { published: true, ministry: { published: true } },
      orderBy: [{ ministry: { order: "asc" } }, { grade: { order: "asc" } }, { order: "asc" }],
      select: { id: true, name: true, ministry: { select: { shortName: true } }, grade: { select: { shortName: true } } },
    }),
    getConcours(),
  ]);

  // ───────── Figures ─────────
  const best = new Map<string, { score: number; tries: number; exam: (typeof attempts)[number]["exam"] }>();
  for (const a of attempts) {
    const b = best.get(a.examId);
    best.set(a.examId, { score: Math.max(b?.score ?? 0, a.score), tries: (b?.tries ?? 0) + 1, exam: a.exam });
  }
  const avg = attempts.length ? round1(attempts.reduce((s, a) => s + a.score, 0) / attempts.length) : 0;
  const bestAll = attempts.length ? Math.max(...attempts.map((a) => a.score)) : 0;
  const answered = attempts.reduce((s, a) => s + a.total, 0);
  const correct = attempts.reduce((s, a) => s + a.correct, 0);
  // Trend: last 5 attempts against the 5 before
  const last5 = attempts.slice(0, 5), prev5 = attempts.slice(5, 10);
  const trend = last5.length && prev5.length ? round1(last5.reduce((s, a) => s + a.score, 0) / last5.length - prev5.reduce((s, a) => s + a.score, 0) / prev5.length) : null;

  // Activity: attempts per day over the last 16 weeks, and the current streak
  const perDay = new Map<string, number>();
  for (const a of attempts) perDay.set(dayKey(a.createdAt), (perDay.get(dayKey(a.createdAt)) ?? 0) + 1);
  const today = new Date();
  // Any study counts for the streak: exams, error review, question of the day
  const studied = new Set([...perDay.keys(), ...studyDays.map((d) => d.day)]);
  const streak = streakFrom(studied);
  const bestStreak = bestStreakFrom(studied);
  const activeDays = [...studied].filter((k) => k >= dayKey(new Date(today.getTime() - 29 * 86_400_000))).length;

  // Specialties the user works on
  const specMap = new Map<string, { cat: (typeof attempts)[number]["exam"]["category"]; scores: number[]; last: Date }>();
  for (const a of attempts) {
    const c = a.exam.category;
    const s = specMap.get(c.id) ?? { cat: c, scores: [], last: a.createdAt };
    s.scores.push(a.score);
    specMap.set(c.id, s);
  }
  const specs = [...specMap.values()].sort((x, y) => +y.last - +x.last).slice(0, 4);
  const specExamCounts = specs.length
    ? await db.exam.groupBy({ by: ["categoryId"], where: { published: true, categoryId: { in: specs.map((s) => s.cat.id) } }, _count: true })
    : [];
  const examCount = new Map(specExamCounts.map((r) => [r.categoryId, r._count]));

  // Next exam: first unattempted exam of the latest specialty, else the weakest one; for newcomers, free exams
  const lastCat = attempts[0]?.exam.category;
  const next = lastCat
    ? (await db.exam.findFirst({ where: { categoryId: lastCat.id, published: true, id: { notIn: [...best.keys()] } }, orderBy: { order: "asc" }, select: { id: true, title: true, durationMin: true } }))
    : null;
  const toReview = [...best.values()].filter((b) => b.score < ORAL).sort((a, b) => a.score - b.score).slice(0, 4);
  const mastered = [...best.values()].filter((b) => b.score >= 14).length;
  const recommended = next ?? (toReview[0] ? { id: toReview[0].exam.id, title: toReview[0].exam.title, durationMin: toReview[0].exam.durationMin } : null);
  const starters = attempts.length
    ? []
    : await db.exam.findMany({
        where: { isFree: true, published: true, category: { published: true, ministry: { published: true } } },
        orderBy: [{ category: { ministry: { order: "asc" } } }, { order: "asc" }],
        take: 4,
        select: { id: true, title: true, durationMin: true, category: { select: { name: true, ministry: { select: { shortName: true, icon: true, logo: true } } } } },
      });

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
  const workedOn = new Set([...specMap.keys(), ...(goalCat ? [goalCat.id] : [])]);
  const myConcours = allConcours
    .filter((c) => c.status !== "past")
    .filter((c) => followed.has(c.id) || (hasProfile && eligibility(c, profile).ok === "yes") || c.specialties.some((s) => workedOn.has(s.id)))
    .slice(0, 5);
  const newConcours = myConcours.filter((c) => Date.now() - new Date(c.createdAt).getTime() < 7 * 86_400_000).length;
  const myBadges = badgeList({ exams: best.size, attempts: attempts.length, bestScore: bestAll, streak, bestStreak, mastered: reviewMastered, dailyRight });

  const firstName = (session.user.name ?? "").split(" ")[0] || "طالب";
  const hour = Number(new Date().toLocaleString("en-US", { timeZone: TZ, hour: "numeric", hourCycle: "h23" }));
  const greeting = hour < 12 ? "صباح الخير" : hour < 18 ? "مساء الخير" : "مساء النور";

  const goalPct = progress && progress.total ? progress.done / progress.total : best.size ? Math.min(1, best.size / 10) : 0;
  const rightPct = answered ? Math.round((correct / answered) * 100) : null;
  const tiles: { href: string; label: string; icon: ReactNode; tint: string; count?: number }[] = [
    { href: goalCat ? `/tracks/${goalCat.slug}` : "/ministries", label: "الامتحانات", icon: <ClipboardList className="size-6" />, tint: "bg-brand-50 text-brand-600" },
    { href: goalCat ? `/tracks/${goalCat.slug}?tab=lessons` : "/lessons", label: "الدروس", icon: <BookOpen className="size-6" />, tint: "bg-amber-50 text-amber-600" },
    { href: "/review", label: "أخطائي", icon: <Brain className="size-6" />, tint: "bg-rose-50 text-rose-600", count: reviewDue },
    { href: goalCat ? `/training/mock/${goalCat.slug}` : "/training", label: "امتحان أبيض", icon: <Timer className="size-6" />, tint: "bg-violet-50 text-violet-600" },
    { href: "/plan", label: "خطتي", icon: <CalendarRange className="size-6" />, tint: "bg-teal-50 text-teal-600" },
    { href: "/training/oral", label: "الشفوي", icon: <Mic className="size-6" />, tint: "bg-sky-50 text-sky-600" },
  ];
  const mission = todayExam ?? recommended;

  return (
    <div className="pb-20">
      {/* ───────── Hero: greeting + today's mission ───────── */}
      <section className="zellige-soft border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 py-8 sm:py-12 lg:grid-cols-[1fr_440px]">
          <div className="fade-up">
            <p className="text-lg text-muted">{greeting}</p>
            <h1 className="mt-0.5 text-3xl font-bold tracking-tight sm:text-4xl">{firstName}</h1>
            <div className="mt-5 flex flex-wrap gap-2">
              {goalDaysLeft !== null && goalDaysLeft >= 0 && (
                <Chip className="bg-brand-50 text-brand-700"><Target className="size-4" />{goalDaysLeft === 0 ? "مباراتك اليوم" : <>باقي <b className="tabular-nums">{goalDaysLeft}</b> يوما على مباراتك</>}</Chip>
              )}
              <Chip className="bg-amber-50 text-amber-700"><Flame className="size-4" /><b className="tabular-nums">{streak}</b> {streak === 1 ? "يوم" : streak === 2 ? "يومان" : "أيام"} متتالية</Chip>
              {sub ? <Chip className="bg-ok-soft text-ok"><BadgeCheck className="size-4" />مشترك</Chip> : <Chip className="bg-subtle text-muted"><Sparkles className="size-4" />حساب مجاني</Chip>}
            </div>
          </div>

          <div className="fade-up delay-1 rounded-3xl bg-brand-600 p-6 text-white sm:p-7">
            <p className="flex items-center gap-2 text-[15px] text-white/80"><Play className="size-4" />مهمة اليوم</p>
            {mission ? (
              <>
                <p className="mt-2 line-clamp-2 text-2xl leading-snug font-bold" dir="auto">{mission.title}</p>
                <p className="mt-1.5 text-white/80">أسئلة جديدة · تصحيح فوري</p>
                <Link href={`/exam/${mission.id}`} className="mt-5 flex h-14 items-center justify-center gap-2 rounded-2xl bg-white text-lg font-semibold text-brand-700 transition-transform active:scale-[0.98]">
                  ابدأ الآن<ArrowLeft className="size-5" />
                </Link>
              </>
            ) : (
              <>
                <p className="mt-2 text-2xl font-bold">اختر مباراتك</p>
                <p className="mt-1.5 text-white/80">وزارتك ثم تخصصك. أول امتحان مجاني.</p>
                <Link href="/#finder" className="mt-5 flex h-14 items-center justify-center gap-2 rounded-2xl bg-white text-lg font-semibold text-brand-700 transition-transform active:scale-[0.98]">
                  ابدأ هنا<ArrowLeft className="size-5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-8 px-4 pt-8">
        {/* ───────── Quick access ───────── */}
        <nav aria-label="وصول سريع" className="fade-up delay-2 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {tiles.map((t) => (
            <Link key={t.label} href={t.href} className="lift relative flex flex-col items-center gap-2.5 rounded-3xl border border-line bg-white px-2 py-5 text-center">
              <span className={cn("grid size-14 place-items-center rounded-2xl", t.tint)}>{t.icon}</span>
              <span className="text-[15px] font-medium">{t.label}</span>
              {!!t.count && <span className="absolute top-2.5 end-2.5 min-w-6 rounded-full bg-rose-600 px-1.5 text-center text-xs leading-6 font-bold text-white tabular-nums">{t.count}</span>}
            </Link>
          ))}
        </nav>

        {/* ───────── Progress + question of the day ───────── */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="p-6">
            <h2 className="text-lg font-bold">تقدمي</h2>
            <div className="mt-4 flex flex-col items-center gap-5 min-[420px]:flex-row min-[420px]:gap-6">
              <BigRing value={goalPct} label={progress ? `${progress.done}/${progress.total}` : `${best.size}`} sub={progress ? "امتحانات" : "منجزة"} />
              <dl className="grid w-full flex-1 gap-3">
                <Stat label="معدلي" value={attempts.length ? `${avg}` : "—"} unit="/20" extra={trend == null ? null : <span className={cn("inline-flex items-center gap-0.5 text-sm", trend >= 0 ? "text-ok" : "text-bad")}>{trend >= 0 ? <TrendingUp className="size-4" /> : <TrendingDown className="size-4" />}{trend >= 0 ? "+" : ""}{trend}</span>} />
                <Stat label="أفضل نقطة" value={attempts.length ? `${bestAll}` : "—"} unit="/20" />
                <Stat label="إجابات صحيحة" value={rightPct === null ? "—" : `${rightPct}%`} />
              </dl>
            </div>
            <div className="mt-5 rounded-2xl bg-subtle p-4">
              <div className="flex items-center justify-between text-[15px]"><span className="text-muted">عتبة الشفوي المعتادة</span><b className="tabular-nums">{ORAL}/20</b></div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white">
                <div className={cn("bar-anim h-full rounded-full", avg >= ORAL ? "bg-ok" : "bg-brand-600")} style={{ width: `${Math.min(100, (avg / ORAL) * 100)}%` }} />
              </div>
              <p className="mt-2 text-sm text-muted">{!attempts.length ? "أنجز امتحانا لتعرف أين تقف." : avg >= ORAL ? "أنت فوق العتبة، حافظ على الإيقاع." : `باقي ${round1(ORAL - avg)} نقطة لبلوغ العتبة.`}</p>
            </div>
          </Card>
          <div id="daily" className="scroll-mt-24"><DailyQuestion /></div>
        </div>

        {/* ───────── My concours goal and today's list ───────── */}
        <GoalCard {...goalProps} />

        {/* ───────── My concours ───────── */}
        <Card className="p-6">
          <SectionHead
            title="مبارياتي"
            text={newConcours ? `${newConcours} ${newConcours === 1 ? "مباراة جديدة" : "مباريات جديدة"} هذا الأسبوع` : undefined}
            action={<Link href="/concours" className="text-[15px] font-medium text-brand-600 hover:underline">الكل</Link>}
          />
          {myConcours.length ? (
            <ConcoursRows items={myConcours.slice(0, 3)} />
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-subtle p-4">
              <p className="text-muted">{hasProfile ? "لا مباراة قادمة تناسبك الآن." : "أدخل شهادتك لنعرض لك مبارياتك."}</p>
              <ButtonLink href="/concours" size="sm">{hasProfile ? "تصفح المباريات" : "اختبار الأهلية"}</ButtonLink>
            </div>
          )}
        </Card>

        {!sub && (
          <div className="flex flex-wrap items-center gap-4 rounded-3xl bg-ink p-6 text-white">
            <span className="grid size-12 place-items-center rounded-2xl bg-white/10"><Crown className="size-6 text-amber-300" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-lg font-bold">افتح كل الامتحانات</p>
              <p className="text-white/75">كل الوزارات والتخصصات والدروس.</p>
            </div>
            <ButtonLink href="/pricing" variant="outline" className="border-0 bg-white text-ink hover:bg-white/90">عروض الاشتراك</ButtonLink>
          </div>
        )}

        {/* ───────── Details, folded away ───────── */}
        <details className="group rounded-3xl border border-line bg-white">
          <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 px-6 py-4 [&::-webkit-details-marker]:hidden">
            <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600"><TrendingUp className="size-5" /></span>
            <span className="flex-1"><span className="block text-lg font-bold">إحصائياتي بالتفصيل</span><span className="text-sm text-muted">النقط، النشاط، الشارات والتخصصات</span></span>
            <ChevronDown className="size-5 text-muted transition-transform group-open:rotate-180" />
          </summary>
          <div className="grid grid-cols-1 gap-6 border-t border-line p-4 sm:p-6 lg:grid-cols-2">
            <section>
              <SectionHead title="تطور نقطك" text="آخر 20 محاولة" />
              {attempts.length >= 2 ? <ScoreChart scores={attempts.slice(0, 20).reverse().map((a) => a.score)} /> : <ChartEmpty />}
            </section>
            <section>
              <SectionHead title="نشاطك" text={`${activeDays} يوما من آخر 30`} />
              <Heatmap perDay={perDay} today={today} />
            </section>
            <section>
              <SectionHead title="محاور للمراجعة" text={`أقل من ${ORAL}/20`} />
              {toReview.length ? (
                <ul className="space-y-1">
                  {toReview.map((b) => (
                    <li key={b.exam.id}>
                      <Link href={`/exam/${b.exam.id}`} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-subtle">
                        <ScoreDot score={b.score} />
                        <span className="min-w-0 flex-1 truncate font-medium" dir="auto">{b.exam.title}</span>
                        <ArrowLeft className="size-4 text-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="flex items-center gap-2 rounded-2xl bg-ok-soft p-3 text-ok"><CheckCircle2 className="size-5" />{attempts.length ? "لا محور تحت العتبة. أحسنت!" : "ستظهر هنا بعد أول امتحان."}</p>
              )}
            </section>
            <section>
              <SectionHead title="شاراتي" text={`${myBadges.filter((b) => b.earned).length} من ${myBadges.length}`} />
              <ul className="grid grid-cols-4 gap-3">
                {myBadges.map((b) => (
                  <li key={b.id} title={`${b.label}: ${b.hint}`} className="flex flex-col items-center gap-1 text-center">
                    <span className={cn("grid size-12 place-items-center rounded-2xl", b.earned ? "bg-sun-soft text-warn" : "bg-subtle text-muted/50")}>
                      {b.earned ? <BadgeIcon name={b.icon} /> : <Lock className="size-4" />}
                    </span>
                    <span className={cn("text-xs leading-tight", b.earned ? "font-medium" : "text-muted")}>{b.label}</span>
                  </li>
                ))}
              </ul>
            </section>
            {specs.length > 0 && (
              <section className="lg:col-span-2">
                <SectionHead title="تخصصاتي" action={<Link href="/ministries" className="text-[15px] font-medium text-brand-600 hover:underline">تخصص آخر</Link>} />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {specs.map(({ cat, scores }) => {
                    const total = examCount.get(cat.id) ?? 0;
                    const done = [...best.values()].filter((b) => b.exam.category.id === cat.id).length;
                    const mean = round1(scores.reduce((s, x) => s + x, 0) / scores.length);
                    return (
                      <Link key={cat.id} href={`/tracks/${cat.slug}`} className="lift flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
                        <Ring value={total ? done / total : 0} label={`${done}/${total}`} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-semibold">{cat.name}</span>
                          <span className="text-sm text-muted">{cat.ministry.shortName} · المعدل {mean}/20</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}
            {starters.length > 0 && (
              <section className="lg:col-span-2">
                <SectionHead title="امتحانات مجانية للبدء" />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {starters.map((e) => (
                    <Link key={e.id} href={`/exam/${e.id}`} className="lift flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
                      <MinistryMark logo={e.category.ministry.logo} icon={e.category.ministry.icon} size="sm" tone="soft" />
                      <span className="min-w-0 flex-1 truncate font-semibold" dir="auto">{e.title}</span>
                      <Badge tone="ok">مجاني</Badge>
                    </Link>
                  ))}
                </div>
              </section>
            )}
            <section className="lg:col-span-2">
              <SectionHead title="آخر المحاولات" />
              {attempts.length ? (
                <ul className="grid gap-1 sm:grid-cols-2">
                  {attempts.slice(0, 6).map((a) => (
                    <li key={a.id}>
                      <Link href={`/exam/${a.exam.id}`} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-subtle">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><TrackIcon name={a.exam.category.icon} className="size-5" /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium" dir="auto">{a.exam.title}</span>
                          <span className="text-sm text-muted">{fmtDateTime(a.createdAt)}</span>
                        </span>
                        <Badge tone={scoreTone(a.score)} className="tabular-nums">{a.score}</Badge>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted">لم تجتز أي امتحان بعد.</p>
              )}
            </section>
            {sub && (
              <section className="lg:col-span-2">
                <SectionHead title={sub.plan?.name ?? "اشتراكي"} text={`حتى ${fmtDate(sub.endsAt)}`} action={<Link href="/pricing" className="text-[15px] font-medium text-brand-600 hover:underline">تمديد</Link>} />
                <SubBar start={sub.startsAt} end={sub.endsAt} />
              </section>
            )}
          </div>
        </details>
      </div>
    </div>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

function BadgeIcon({ name }: { name: string }) {
  const I = { flag: Flag, medal: Medal, star: Star, flame: Flame, crown: Crown, brain: Brain, sun: Sun }[name] ?? Star;
  return <I className="size-5" />;
}

function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[15px]", className)}>{children}</span>;
}

function SectionHead({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-baseline gap-3">
      <div className="flex-1">
        <h2 className="text-lg font-bold">{title}</h2>
        {text && <p className="text-sm text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}

function Stat({ label, value, unit, extra }: { label: string; value: string; unit?: string; extra?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <dt className="whitespace-nowrap text-muted">{label}</dt>
      <dd className="flex items-baseline gap-1.5 text-xl font-bold tabular-nums">{extra}{value}{unit && <span className="text-sm font-medium text-muted">{unit}</span>}</dd>
    </div>
  );
}

/** Large progress ring with a count-up stroke. */
function BigRing({ value, label, sub }: { value: number; label: string; sub: string }) {
  const r = 50, c = 2 * Math.PI * r;
  return (
    <div className="relative size-32 shrink-0">
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-subtle)" strokeWidth="11" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-brand-600)" strokeWidth="11" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value))} className="ring-anim" style={{ ["--ring-c" as string]: `${c}` }} />
      </svg>
      <span className="absolute inset-0 grid place-content-center text-center">
        <span className="text-2xl font-bold tabular-nums" dir="ltr">{label}</span>
        <span className="text-sm text-muted">{sub}</span>
      </span>
    </div>
  );
}

/** Line chart of scores (oldest → newest), with the oral threshold. Pure SVG. */
function ScoreChart({ scores }: { scores: number[] }) {
  const W = 640, H = 220, px = 28, py = 16;
  const x = (i: number) => px + (i * (W - px * 2)) / Math.max(1, scores.length - 1);
  const y = (s: number) => py + (1 - s / 20) * (H - py * 2);
  const line = scores.map((s, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(s).toFixed(1)}`).join(" ");
  const area = `${line} L${x(scores.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;
  return (
    <div dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="تطور النقط">
        {[0, 5, 10, 15, 20].map((g) => (
          <g key={g}>
            <line x1={px} x2={W - px} y1={y(g)} y2={y(g)} stroke="var(--color-line)" strokeDasharray={g === 0 ? undefined : "3 5"} />
            <text x={px - 8} y={y(g) + 4} fontSize="11" textAnchor="end" fill="var(--color-muted)">{g}</text>
          </g>
        ))}
        <line x1={px} x2={W - px} y1={y(ORAL)} y2={y(ORAL)} stroke="var(--color-ok)" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x={W - px} y={y(ORAL) - 6} fontSize="11" textAnchor="end" fill="var(--color-ok)" fontWeight="600">عتبة الشفوي {ORAL}</text>
        <path d={area} fill="var(--color-brand-500)" opacity="0.1" />
        <path d={line} fill="none" stroke="var(--color-brand-600)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {scores.map((s, i) => (
          <circle key={i} cx={x(i)} cy={y(s)} r={i === scores.length - 1 ? 5 : 3.5} fill="white" stroke={s >= ORAL ? "var(--color-ok)" : s >= 10 ? "var(--color-warn)" : "var(--color-bad)"} strokeWidth="2.5">
            <title>{`${s}/20`}</title>
          </circle>
        ))}
      </svg>
    </div>
  );
}

function ChartEmpty() {
  return (
    <div className="grid h-44 place-items-center rounded-xl border border-dashed border-line text-center text-sm text-muted">
      <div><TrendingUp className="mx-auto mb-2 size-6 text-brand-500" />أنجز محاولتين على الأقل لرؤية تطور نقطك</div>
    </div>
  );
}

/** 26-week activity calendar, one cell per day, stretched to the card width. */
function Heatmap({ perDay, today }: { perDay: Map<string, number>; today: Date }) {
  const weeks = 26;
  // Start on the Monday (week starts Monday) of the first week
  const dow = (Number(new Date(today.toLocaleString("en-US", { timeZone: TZ })).getDay()) + 6) % 7;
  const start = new Date(today.getTime() - ((weeks - 1) * 7 + dow) * 86_400_000);
  const cols = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const date = new Date(start.getTime() + (w * 7 + d) * 86_400_000);
      const k = dayKey(date);
      return { k, n: perDay.get(k) ?? 0, future: date > today };
    }),
  );
  const shade = (n: number) => (n === 0 ? "bg-subtle" : n === 1 ? "bg-brand-100" : n <= 3 ? "bg-brand-500/70" : "bg-brand-700");
  const total = cols.flat().reduce((s, c) => s + c.n, 0);
  return (
    <div dir="ltr">
      <div className="grid gap-[3px] sm:gap-1" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}>
        {cols.map((col, i) => (
          <div key={i} className="grid gap-[3px] sm:gap-1">
            {col.map((c) => (
              <span key={c.k} title={`${c.k} · ${c.n}`} className={cn("aspect-square w-full rounded-[3px] sm:rounded-[4px]", c.future ? "bg-transparent" : shade(c.n))} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-muted" dir="rtl">
        <span>{total} محاولة خلال 6 أشهر</span>
        <span className="flex items-center gap-1" dir="ltr">
          أقل
          {["bg-subtle", "bg-brand-100", "bg-brand-500/70", "bg-brand-700"].map((c) => <span key={c} className={cn("size-3 rounded-[3px]", c)} />)}
          أكثر
        </span>
      </div>
    </div>
  );
}

/** Small progress ring, value in [0, 1]. */
function Ring({ value, label }: { value: number; label: string }) {
  const r = 22, c = 2 * Math.PI * r;
  return (
    <div className="relative size-14 shrink-0">
      <svg viewBox="0 0 56 56" className="size-full -rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="var(--color-subtle)" strokeWidth="6" />
        <circle cx="28" cy="28" r={r} fill="none" stroke="var(--color-brand-600)" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value))} />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-xs font-semibold tabular-nums" dir="ltr">{label}</span>
    </div>
  );
}

function ScoreDot({ score }: { score: number }) {
  const t = scoreTone(score);
  return <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg text-xs font-bold tabular-nums", t === "ok" ? "bg-ok-soft text-ok" : t === "warn" ? "bg-warn-soft text-warn" : "bg-bad-soft text-bad")}>{score}</span>;
}

function SubBar({ start, end }: { start: Date; end: Date }) {
  const total = +end - +start, used = Math.min(total, Math.max(0, Date.now() - +start));
  const left = daysLeft(end);
  return (
    <div className="mt-4">
      <div className="flex justify-between text-xs text-muted"><span>{left} يوما متبقيا</span><span>{Math.round((used / total) * 100)}%</span></div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-subtle">
        <div className={cn("h-full rounded-full", left <= 7 ? "bg-warn" : "bg-ok")} style={{ width: `${(used / total) * 100}%` }} />
      </div>
    </div>
  );
}
