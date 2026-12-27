import {
  ArrowLeft, BadgeCheck, BookOpen, CalendarDays, CheckCircle2, ClipboardList, Crown, Flame, GraduationCap,
  Brain, Flag, ListChecks, Lock, Medal, Play, RotateCcw, Sparkles, Star, Sun, Target, Timer, TrendingDown, TrendingUp, Trophy, CalendarRange, Mic,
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

  return (
    <div className="bg-subtle/60 pb-16">
      {/* ───────── Header ───────── */}
      <section className="bg-brand-600 text-white">
        <div className="mx-auto grid grid-cols-1 max-w-6xl gap-8 px-4 pt-10 pb-20 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="fade-up">
            <p className="text-white/75">{greeting}،</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{firstName} 👋</h1>
            <p className="mt-3 max-w-xl text-white/85">
              {attempts.length === 0
                ? "ابدأ بأول امتحان تجريبي لتعرف مستواك. كل محاولة تعطيك أسئلة جديدة وتصحيحا فوريا."
                : avg >= ORAL
                  ? `معدلك ${avg}/20، فوق عتبة الشفوي المعتادة (${ORAL}/20). حافظ على الإيقاع.`
                  : `معدلك ${avg}/20. تحتاج إلى ${round1(ORAL - avg)} نقطة إضافية لبلوغ عتبة الشفوي المعتادة.`}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <Pill><Flame className="size-4 text-amber-300" />سلسلة النشاط: {streak} {streak === 1 ? "يوم" : streak === 2 ? "يومان" : "أيام"}</Pill>
              <Pill><CalendarDays className="size-4" />أيام النشاط خلال 30 يوما: {activeDays}</Pill>
              {sub ? <Pill><BadgeCheck className="size-4 text-emerald-300" />مشترك · {daysLeft(sub.endsAt)} يوما متبقيا</Pill> : <Pill><Sparkles className="size-4" />الحساب المجاني</Pill>}
            </div>
          </div>

          {/* Continue card */}
          <div className="fade-up delay-1 rounded-2xl bg-white p-5 text-ink shadow-[var(--shadow-pop)]">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-600"><Play className="size-4" />{recommended ? (next ? "تابع من حيث توقفت" : "أعد المحور الأضعف") : "ابدأ من هنا"}</p>
            {recommended ? (
              <>
                <p className="mt-2 line-clamp-2 text-lg leading-snug font-bold" dir="auto">{recommended.title}</p>
                <p className="mt-1 text-sm text-muted">{lastCat?.name} · {recommended.durationMin} دقيقة · أسئلة جديدة في كل محاولة</p>
                <ButtonLink href={`/exam/${recommended.id}`} className="mt-4 w-full">ابدأ الامتحان<ArrowLeft className="size-4" /></ButtonLink>
              </>
            ) : (
              <>
                <p className="mt-2 text-lg font-bold">اختر وزارتك وتخصصك</p>
                <p className="mt-1 text-sm text-muted">ثلاث نقرات للوصول إلى امتحانات مباراتك، وأول امتحان مجاني.</p>
                <ButtonLink href="/#finder" className="mt-4 w-full">جد مباراتك<ArrowLeft className="size-4" /></ButtonLink>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto -mt-12 max-w-6xl px-4">
        {/* ───────── KPIs ───────── */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Kpi icon={<Target className="size-5" />} label="معدل النقط" value={`${avg}`} unit="/20" tone={attempts.length ? scoreTone(avg) : "neutral"}
            foot={trend == null ? "على كل المحاولات" : <span className={cn("inline-flex items-center gap-1", trend >= 0 ? "text-ok" : "text-bad")}>{trend >= 0 ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />}{trend >= 0 ? "+" : ""}{trend} مقارنة بالمحاولات السابقة</span>} />
          <Kpi icon={<Trophy className="size-5" />} label="أفضل نقطة" value={`${bestAll}`} unit="/20" tone="brand" foot={`${mastered} امتحانات متقنة (14/20 فأكثر)`} />
          <Kpi icon={<ClipboardList className="size-5" />} label="امتحانات منجزة" value={`${best.size}`} tone="brand" foot={`${attempts.length} محاولة في المجموع`} />
          <Kpi icon={<ListChecks className="size-5" />} label="أسئلة مجاب عنها" value={`${answered}`} tone="brand" foot={answered ? `${Math.round((correct / answered) * 100)}% إجابات صحيحة` : "ابدأ أول امتحان"} />
        </div>

        <div className="mt-6"><GoalCard {...goalProps} /></div>

        {/* ───────── Exam-condition training ───────── */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {([
            ["/plan", "خطة المراجعة", CalendarRange],
            [goalCat ? `/training/mock/${goalCat.slug}` : "/training", "امتحان أبيض", Timer],
            ["/training/national", "المباراة البيضاء", Medal],
            ["/training/oral", "الشفوي والكتابي", Mic],
          ] as const).map(([href, label, I]) => (
            <Link key={label} href={href} className="flex items-center gap-2 rounded-xl border border-line bg-white p-3 text-sm font-medium hover:shadow-[var(--shadow-pop)]">
              <span className="grid size-8 place-items-center rounded-lg bg-brand-50 text-brand-600"><I className="size-4" /></span>{label}
            </Link>
          ))}
        </div>

        {/* ───────── My concours ───────── */}
        <Card className="mt-6 p-5 sm:p-6">
          <SectionHead
            title="مبارياتي"
            text={myConcours.length ? (newConcours ? `${newConcours} ${newConcours === 1 ? "مباراة أضيفت" : "مباريات أضيفت"} هذا الأسبوع` : "المباريات التي تتابعها أو تناسب ملفك") : "المباريات المفتوحة والقادمة التي تناسبك"}
            icon={<Flag className="size-4" />}
            action={<Link href="/concours" className="text-sm font-medium text-brand-600 hover:underline">كل المباريات</Link>}
          />
          {myConcours.length ? (
            <ConcoursRows items={myConcours} />
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-line p-4">
              <p className="text-sm text-muted">{hasProfile ? "لا توجد حاليا مباراة قادمة تناسب ملفك. تابع المباريات التي تهمك لتظهر هنا مع العد التنازلي." : "أدخل شهادتك ومجالك وسنة ازديادك، ونعرض لك هنا المباريات التي يمكنك اجتيازها."}</p>
              <ButtonLink href="/concours" size="sm">{hasProfile ? "تصفح المباريات" : "اختبار الأهلية"}</ButtonLink>
            </div>
          )}
        </Card>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* ───────── Main column ───────── */}
          <div className="min-w-0 space-y-6 lg:col-span-2">
            <Card className="p-5 sm:p-6">
              <SectionHead title="تطور نقطك" text="آخر 20 محاولة، مع عتبة الشفوي المعتادة" icon={<TrendingUp className="size-4" />} />
              {attempts.length >= 2 ? <ScoreChart scores={attempts.slice(0, 20).reverse().map((a) => a.score)} /> : <ChartEmpty />}
            </Card>

            <Card className="p-5 sm:p-6">
              <SectionHead title="نشاطك" text="المحاولات يوميا خلال آخر 6 أشهر" icon={<CalendarDays className="size-4" />} />
              <Heatmap perDay={perDay} today={today} />
            </Card>

            <Card className="p-5 sm:p-6">
              <SectionHead title="تخصصاتي" text="التخصصات التي تتدرب عليها" icon={<GraduationCap className="size-4" />} action={<Link href="/ministries" className="text-sm font-semibold text-brand-600 hover:underline">تخصص آخر</Link>} />
              {specs.length ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {specs.map(({ cat, scores }) => {
                    const total = examCount.get(cat.id) ?? 0;
                    const done = [...best.values()].filter((b) => b.exam.category.id === cat.id).length;
                    const mean = round1(scores.reduce((s, x) => s + x, 0) / scores.length);
                    return (
                      <Link key={cat.id} href={`/tracks/${cat.slug}`} className="ring-glow group rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-pop)]">
                        <div className="flex items-start gap-3">
                          <Ring value={total ? done / total : 0} label={`${done}/${total}`} />
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-2 leading-snug font-semibold">{cat.name}</p>
                            <p className="mt-0.5 text-xs text-muted">{cat.ministry.shortName} · {cat.grade.shortName}</p>
                            <div className="mt-2 flex items-center gap-2">
                              <Badge tone={scoreTone(mean)} className="tabular-nums">المعدل {mean}/20</Badge>
                              <span className="text-xs text-muted">{scores.length} محاولة</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : starters.length ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {starters.map((e) => (
                    <Link key={e.id} href={`/exam/${e.id}`} className="ring-glow flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5">
                      <MinistryMark logo={e.category.ministry.logo} icon={e.category.ministry.icon} size="sm" tone="soft" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold" dir="auto">{e.title}</p>
                        <p className="truncate text-xs text-muted">{e.category.ministry.shortName} · {e.category.name}</p>
                      </div>
                      <Badge tone="ok">مجاني</Badge>
                    </Link>
                  ))}
                </div>
              ) : null}
            </Card>
          </div>

          {/* ───────── Side column ───────── */}
          <div className="space-y-6">
            <div id="daily" className="scroll-mt-24"><DailyQuestion /></div>

            <Link href="/review" className="ring-glow block rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-0.5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-bad-soft text-bad"><Brain className="size-5" /></span>
                <div className="flex-1">
                  <p className="font-semibold">أخطائي</p>
                  <p className="text-xs text-muted">{reviewLearning ? `${reviewLearning} سؤالا قيد المراجعة · ${reviewMastered} متقن` : "كل سؤال تخطئ فيه يعود حتى تتقنه"}</p>
                </div>
                {reviewDue > 0 ? <span className="rounded-full bg-bad px-2.5 py-1 text-sm font-bold text-white tabular-nums">{reviewDue}</span> : <ArrowLeft className="size-4 text-muted" />}
              </div>
            </Link>

            <Card className="p-5">
              <SectionHead title="شاراتي" text={`${myBadges.filter((b) => b.earned).length} من ${myBadges.length}`} icon={<Medal className="size-4" />} />
              <ul className="grid grid-cols-4 gap-2">
                {myBadges.map((b) => (
                  <li key={b.id} title={`${b.label}: ${b.hint}`} className="flex flex-col items-center gap-1 text-center">
                    <span className={cn("grid size-11 place-items-center rounded-2xl", b.earned ? "bg-sun-soft text-warn" : "bg-subtle text-muted/50")}>
                      {b.earned ? <BadgeIcon name={b.icon} /> : <Lock className="size-4" />}
                    </span>
                    <span className={cn("text-[11px] leading-tight", b.earned ? "font-medium" : "text-muted")}>{b.label}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {sub ? (
              <Card className="p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-ok-soft text-ok"><Crown className="size-5" /></span>
                  <div>
                    <p className="font-semibold">{sub.plan?.name ?? "اشتراك"}</p>
                    <p className="text-xs text-muted">حتى {fmtDate(sub.endsAt)}</p>
                  </div>
                </div>
                <SubBar start={sub.startsAt} end={sub.endsAt} />
                <Link href="/pricing" className="mt-3 inline-block text-sm font-semibold text-brand-600 hover:underline">تمديد الاشتراك</Link>
              </Card>
            ) : (
              <div className="rounded-2xl bg-ink p-5 text-white">
                <Crown className="size-6 text-amber-300" />
                <p className="mt-3 text-lg font-bold">افتح كل الامتحانات</p>
                <p className="mt-1 text-sm text-white/75">كل الوزارات والدرجات والتخصصات، بنوك أسئلة متجددة، وكل الدروس.</p>
                <ButtonLink href="/pricing" variant="outline" className="mt-4 w-full border-white/20 bg-white text-ink hover:bg-white/90">عروض الاشتراك</ButtonLink>
              </div>
            )}

            <Card className="p-5">
              <SectionHead title="محاور للمراجعة" text={`أقل من ${ORAL}/20`} icon={<RotateCcw className="size-4" />} />
              {toReview.length ? (
                <ul className="space-y-2">
                  {toReview.map((b) => (
                    <li key={b.exam.id}>
                      <Link href={`/exam/${b.exam.id}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-subtle">
                        <ScoreDot score={b.score} />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium" dir="auto">{b.exam.title}</span>
                          <span className="text-xs text-muted">{b.tries} محاولة · أفضل نقطة {b.score}/20</span>
                        </span>
                        <ArrowLeft className="size-4 text-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="flex items-center gap-2 rounded-xl bg-ok-soft p-3 text-sm text-ok"><CheckCircle2 className="size-4" />{attempts.length ? "لا محور تحت العتبة. أحسنت!" : "ستظهر هنا المحاور التي تحتاج إلى مراجعة."}</p>
              )}
            </Card>

            <Card className="p-5">
              <SectionHead title="آخر المحاولات" icon={<Timer className="size-4" />} />
              {attempts.length ? (
                <ul className="-mx-2 space-y-1">
                  {attempts.slice(0, 6).map((a) => (
                    <li key={a.id}>
                      <Link href={`/exam/${a.exam.id}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-subtle">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><TrackIcon name={a.exam.category.icon} className="size-4" /></span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium" dir="auto">{a.exam.title}</span>
                          <span className="text-xs text-muted">{fmtDateTime(a.createdAt)} · {a.mode === "timed" ? "امتحان" : "تدريب"}</span>
                        </span>
                        <Badge tone={scoreTone(a.score)} className="tabular-nums">{a.score}</Badge>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted">لم تجتز أي امتحان بعد.</p>
              )}
            </Card>

            <Link href="/lessons" className="ring-glow flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5">
              <span className="grid size-10 place-items-center rounded-xl bg-amber-50 text-amber-600"><BookOpen className="size-5" /></span>
              <span className="flex-1"><span className="block font-semibold">الدروس</span><span className="text-xs text-muted">ملخصات ما يتكرر في المباريات</span></span>
              <ArrowLeft className="size-4 text-muted" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Pieces ───────────────────────── */

function BadgeIcon({ name }: { name: string }) {
  const I = { flag: Flag, medal: Medal, star: Star, flame: Flame, crown: Crown, brain: Brain, sun: Sun }[name] ?? Star;
  return <I className="size-5" />;
}

function Pill({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 ring-1 ring-white/20">{children}</span>;
}

function SectionHead({ title, text, icon, action }: { title: string; text?: string; icon?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      {icon && <span className="mt-0.5 grid size-8 place-items-center rounded-lg bg-brand-50 text-brand-600">{icon}</span>}
      <div className="flex-1">
        <h2 className="font-semibold">{title}</h2>
        {text && <p className="text-xs text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}

function Kpi({ icon, label, value, unit, foot, tone }: { icon: ReactNode; label: string; value: string; unit?: string; foot: ReactNode; tone: "ok" | "warn" | "bad" | "brand" | "neutral" }) {
  const t = { ok: "bg-ok-soft text-ok", warn: "bg-warn-soft text-warn", bad: "bg-bad-soft text-bad", brand: "bg-brand-50 text-brand-600", neutral: "bg-subtle text-muted" }[tone];
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted">{label}</p>
        <span className={cn("grid size-9 place-items-center rounded-xl", t)}>{icon}</span>
      </div>
      <p className="mt-2 text-3xl font-bold tracking-tight tabular-nums">{value}<span className="text-base font-medium text-muted">{unit}</span></p>
      <p className="mt-1 text-xs text-muted">{foot}</p>
    </Card>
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
