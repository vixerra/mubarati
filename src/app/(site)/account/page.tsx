import { ArrowLeft, BadgeCheck, Bell, Brain, CalendarRange, CheckCircle2, ChevronLeft, CreditCard, Crown, Flame, Lock, MessageCircle, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { WHATSAPP_GROUP_URL } from "~/components/whatsapp-float";
import { Badge, ButtonLink, Card } from "~/components/ui";
import { TrackIcon } from "~/lib/icons";
import { cn, fmtDate, fmtDateTime, scoreTone } from "~/lib/utils";
import { activePasses, activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { badges as badgeList, bestStreakFrom, MASTERED_BOX, streakFrom } from "~/server/study";
import { BadgeIcon, ChartEmpty, dayKey, Heatmap, ORAL, Ring, round1, ScoreChart, ScoreDot, SectionHead, SubBar } from "./parts";

export const metadata = { title: "حسابي", robots: { index: false, follow: false } };

/** "حسابي": who I am, my subscription, my results in detail, and help. */
export default async function Account() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/account");
  const uid = session.user.id;

  const [sub, passes, admin, attempts, studyDays, reviewMastered, reviewDue, dailyRight, followed] = await Promise.all([
    activeSubscription(uid),
    activePasses(uid),
    isAdmin(uid),
    db.attempt.findMany({
      where: { userId: uid },
      orderBy: { createdAt: "desc" },
      include: { exam: { select: { id: true, title: true, category: { select: { id: true, slug: true, name: true, icon: true, ministry: { select: { shortName: true } } } } } } },
    }),
    db.studyDay.findMany({ where: { userId: uid }, select: { day: true } }),
    db.reviewItem.count({ where: { userId: uid, box: MASTERED_BOX } }),
    db.reviewItem.count({ where: { userId: uid, box: { lt: MASTERED_BOX }, dueAt: { lte: new Date() } } }),
    db.dailyAnswer.count({ where: { userId: uid, correct: true } }),
    db.user.findUnique({ where: { id: uid }, select: { _count: { select: { followedConcours: true } } } }),
  ]);

  const best = new Map<string, { score: number; exam: (typeof attempts)[number]["exam"] }>();
  for (const a of attempts) {
    const b = best.get(a.examId);
    best.set(a.examId, { score: Math.max(b?.score ?? 0, a.score), exam: a.exam });
  }
  const avg = attempts.length ? round1(attempts.reduce((s, a) => s + a.score, 0) / attempts.length) : null;
  const bestAll = attempts.length ? Math.max(...attempts.map((a) => a.score)) : 0;

  const perDay = new Map<string, number>();
  for (const a of attempts) perDay.set(dayKey(a.createdAt), (perDay.get(dayKey(a.createdAt)) ?? 0) + 1);
  const today = new Date();
  const studied = new Set([...perDay.keys(), ...studyDays.map((d) => d.day)]);
  const streak = streakFrom(studied);
  const activeDays = [...studied].filter((k) => k >= dayKey(new Date(today.getTime() - 29 * 86_400_000))).length;
  const toReview = [...best.values()].filter((b) => b.score < ORAL).sort((a, b) => a.score - b.score).slice(0, 5);
  const myBadges = badgeList({ exams: best.size, attempts: attempts.length, bestScore: bestAll, streak, bestStreak: bestStreakFrom(studied), mastered: reviewMastered, dailyRight });

  // Specialties practised, with progress
  const specMap = new Map<string, { cat: (typeof attempts)[number]["exam"]["category"]; scores: number[] }>();
  for (const a of attempts) {
    const s = specMap.get(a.exam.category.id) ?? { cat: a.exam.category, scores: [] };
    s.scores.push(a.score);
    specMap.set(a.exam.category.id, s);
  }
  const specs = [...specMap.values()].slice(0, 4);
  const examCount = new Map(
    specs.length
      ? (await db.exam.groupBy({ by: ["categoryId"], where: { published: true, categoryId: { in: specs.map((s) => s.cat.id) } }, _count: true })).map((r) => [r.categoryId, r._count])
      : [],
  );

  const name = session.user.name || session.user.email || "";
  const status = sub ? (sub.plan?.name ?? "مشترك") : passes.length ? `باس: ${passes[0]!.plan.replace(/^باس مباراة /, "")}` : "حساب مجاني";

  return (
    <div className="mx-auto max-w-3xl space-y-5 px-4 py-8 pb-24 sm:py-10">
      {/* ───────── Who I am ───────── */}
      <div className="flex items-center gap-4">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-50 text-xl font-bold text-brand-700">{name.slice(0, 1).toUpperCase()}</span>
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-bold">{name}</h1>
          <p className={cn("flex items-center gap-1.5 text-[15px]", sub || passes.length ? "text-ok" : "text-muted")}>
            {sub || passes.length ? <BadgeCheck className="size-4" /> : <Sparkles className="size-4" />}
            <span className="truncate">{status}</span>
          </p>
        </div>
      </div>

      {/* ───────── Three figures ───────── */}
      <Card className="grid grid-cols-3 divide-x divide-x-reverse divide-line py-4 text-center">
        <Figure value={avg == null ? "—" : `${avg}`} unit={avg == null ? undefined : "/20"} label="معدلي" />
        <Figure value={`${best.size}`} label="امتحانات منجزة" />
        <Figure value={`${streak}`} label="أيام متتالية" icon={<Flame className="size-4 text-amber-500" />} />
      </Card>

      {/* ───────── Subscription ───────── */}
      {sub ? (
        <Card className="p-5">
          <SectionHead title={sub.plan?.name ?? "اشتراكي"} text={`صالح حتى ${fmtDate(sub.endsAt)}`} action={<Link href="/pricing" className="text-[15px] font-medium text-brand-600 hover:underline">تمديد</Link>} />
          <SubBar start={sub.startsAt} end={sub.endsAt} />
        </Card>
      ) : (
        <Link href="/pricing" className="flex items-center gap-4 rounded-3xl bg-ink p-5 text-white">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10"><Crown className="size-6 text-amber-300" /></span>
          <span className="min-w-0 flex-1">
            <span className="block text-lg font-bold">اشترك وافتح كل شيء</span>
            <span className="text-white/75">كل الوزارات والتخصصات، أو باس مباراة واحدة بـ 29 درهم</span>
          </span>
          <ArrowLeft className="size-5 shrink-0" />
        </Link>
      )}

      {/* ───────── Shortcuts ───────── */}
      <nav aria-label="حسابي" className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
        <Row href="#results" icon={<TrendingUp className="size-5" />} label="نتائجي بالتفصيل" hint="النقط والشارات" />
        <Row href="/review" icon={<Brain className="size-5" />} label="مراجعة أخطائي" hint={reviewDue ? `${reviewDue} سؤالا` : undefined} />
        <Row href="/plan" icon={<CalendarRange className="size-5" />} label="خطة المراجعة" />
        <Row href="/concours" icon={<Bell className="size-5" />} label="المباريات التي أتابعها" hint={followed?._count.followedConcours ? `${followed._count.followedConcours}` : undefined} />
        <Row href="/ministries" icon={<Target className="size-5" />} label="بدّل مباراتي أو تخصصي" />
        <Row href="/pricing" icon={<CreditCard className="size-5" />} label="الاشتراك والأسعار" />
        {admin && <Row href="/admin" icon={<ShieldCheck className="size-5" />} label="لوحة الإدارة" />}
      </nav>

      <a href={WHATSAPP_GROUP_URL} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-[#e7f6ec] font-semibold text-[#14532d]">
        <MessageCircle className="size-5" />تحتاج مساعدة؟ راسلنا على واتساب
      </a>

      {/* ───────── Results in detail ───────── */}
      <section id="results" className="scroll-mt-24 space-y-5 pt-4">
        <h2 className="text-xl font-bold">نتائجي بالتفصيل</h2>
        <Card className="p-5">
          <SectionHead title="تطور نقطك" text="آخر 20 محاولة" />
          {attempts.length >= 2 ? <ScoreChart scores={attempts.slice(0, 20).reverse().map((a) => a.score)} /> : <ChartEmpty />}
        </Card>
        <Card className="p-5">
          <SectionHead title="نشاطك" text={`${activeDays} يوما من آخر 30`} />
          <Heatmap perDay={perDay} today={today} />
        </Card>
        <Card className="p-5">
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
        </Card>
        {specs.length > 0 && (
          <Card className="p-5">
            <SectionHead title="تخصصاتي" />
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {specs.map(({ cat, scores }) => {
                const total = examCount.get(cat.id) ?? 0;
                const done = [...best.values()].filter((b) => b.exam.category.id === cat.id).length;
                return (
                  <Link key={cat.id} href={`/tracks/${cat.slug}`} className="lift flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
                    <Ring value={total ? done / total : 0} label={`${done}/${total}`} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{cat.name}</span>
                      <span className="text-sm text-muted">{cat.ministry.shortName} · المعدل {round1(scores.reduce((s, x) => s + x, 0) / scores.length)}/20</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </Card>
        )}
        <Card className="p-5">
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
        </Card>
        <Card className="p-5">
          <SectionHead title="آخر المحاولات" />
          {attempts.length ? (
            <ul className="grid gap-1">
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-muted">لم تجتز أي امتحان بعد.</p>
              <ButtonLink href="/prepare" size="sm">ابدأ التحضير</ButtonLink>
            </div>
          )}
        </Card>
      </section>
    </div>
  );
}

function Figure({ value, unit, label, icon }: { value: string; unit?: string; label: string; icon?: ReactNode }) {
  return (
    <div className="px-2">
      <p className="flex items-baseline justify-center gap-1 text-2xl font-bold tabular-nums">{icon}{value}{unit && <span className="text-sm font-medium text-muted">{unit}</span>}</p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}

function Row({ href, icon, label, hint }: { href: string; icon: ReactNode; label: string; hint?: string }) {
  return (
    <Link href={href} className="flex min-h-14 items-center gap-3 px-5 py-3 hover:bg-subtle/70">
      <span className="text-muted">{icon}</span>
      <span className="flex-1 text-[16px]">{label}</span>
      {hint && <span className="text-sm text-muted">{hint}</span>}
      <ChevronLeft className="size-4 text-muted" />
    </Link>
  );
}
