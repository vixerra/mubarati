import { ArrowLeft, BookOpen, Briefcase, CalendarDays, CheckCircle2, ChevronLeft, GraduationCap, Info, Landmark, Lock, Play, CalendarRange, Timer } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { lessonStats } from "~/components/lesson-body";
import { abs, clip, SITE_URL } from "~/lib/site";
import { BenefitsList, SalaryCard, salaryLabel } from "~/components/pay";
import { ConcoursRows, countdown } from "~/components/concours-strip";
import { getConcours } from "~/server/concours";
import { Badge, ButtonLink } from "~/components/ui";
import { TrackIcon } from "~/lib/icons";
import { LANG_LABEL, cn, perAttempt, scoreTone } from "~/lib/utils";
import { activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

type Tab = "exams" | "lessons" | "concours";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = await db.category.findUnique({
    where: { slug },
    select: { name: true, description: true, targets: true, published: true, ministry: { select: { name: true, shortName: true } }, grade: { select: { name: true } }, _count: { select: { exams: { where: { published: true } }, lessons: { where: { published: true } } } } },
  });
  if (!c?.published) return {};
  const title = `مباراة ${c.grade.name} ${c.name} · ${c.ministry.shortName}: امتحانات مصححة`;
  const description = clip(`${c.name} (${c.grade.name}، ${c.ministry.name}): ${c._count.exams} امتحانات QCM بتصحيح فوري وشرح، و${c._count.lessons} دروس للمراجعة. ${c.description}${c.targets ? ` ${c.targets}` : ""}`);
  return { title, description, alternates: { canonical: `/tracks/${slug}` }, openGraph: { title, description, url: `/tracks/${slug}` } };
}

export default async function TrackPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ tab?: string }> }) {
  const { slug } = await params;
  const { tab: rawTab } = await searchParams;
  const tab: Tab = rawTab === "lessons" || rawTab === "concours" ? rawTab : "exams";

  const cat = await db.category.findUnique({
    where: { slug },
    include: {
      ministry: true,
      grade: true,
      exams: { where: { published: true }, orderBy: { order: "asc" }, include: { _count: { select: { questions: true } } } },
      lessons: { where: { published: true }, orderBy: { order: "asc" } },
    },
  });
  if (!cat?.published || !cat.ministry.published || !cat.grade.published) notFound();

  const session = await auth();
  const uid = session?.user?.id;
  const [sub, admin, best, allConcours] = await Promise.all([
    activeSubscription(uid),
    isAdmin(uid),
    uid ? db.attempt.groupBy({ by: ["examId"], where: { userId: uid, examId: { in: cat.exams.map((e) => e.id) } }, _max: { score: true } }) : Promise.resolve([]),
    getConcours(),
  ]);
  const concours = allConcours.filter((c) => c.status !== "past" && c.specialties.some((s) => s.id === cat.id));
  const full = !!sub || admin;
  const bestOf = (id: string) => best.find((b) => b.examId === id)?._max.score ?? null;
  const done = cat.exams.filter((e) => bestOf(e.id) != null).length;

  // Exams shared by every specialty (flag set in the admin) are listed apart from the specialty's own
  const own = cat.exams.filter((e) => !e.isCommon);
  const common = cat.exams.filter((e) => e.isCommon);
  // Next step: the first open exam not attempted yet, else the weakest one
  const open = (e: (typeof cat.exams)[number]) => e.isFree || full;
  const next = cat.exams.find((e) => open(e) && bestOf(e.id) == null)
    ?? [...cat.exams].filter((e) => open(e)).sort((a, b) => (bestOf(a.id) ?? 0) - (bestOf(b.id) ?? 0))[0];

  const tabs: { id: Tab; label: string; n?: number }[] = [
    { id: "exams", label: "الامتحانات", n: cat.exams.length },
    { id: "lessons", label: "الدروس", n: cat.lessons.length },
    { id: "concours", label: "عن المباراة" },
  ];

  const ld = [
    breadcrumb([["مباراتي", SITE_URL], [cat.ministry.name, abs(`/ministries/${cat.ministry.slug}`)], [`${cat.grade.shortName} · ${cat.name}`, abs(`/tracks/${cat.slug}`)]]),
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: `التحضير لمباراة ${cat.grade.name}: ${cat.name} (${cat.ministry.shortName})`,
      description: cat.description,
      url: abs(`/tracks/${cat.slug}`),
      inLanguage: [...new Set(cat.exams.map((e) => e.lang))],
      educationalLevel: cat.grade.name,
      provider: { "@type": "EducationalOrganization", "@id": `${SITE_URL}/#org`, name: "مباراتي", url: SITE_URL },
      hasPart: [
        ...cat.exams.map((e) => ({ "@type": "Quiz", name: e.title, educationalUse: "practice exam", isAccessibleForFree: e.isFree })),
        ...cat.lessons.map((l) => ({ "@type": "LearningResource", name: l.title, url: abs(`/lesson/${l.id}`), isAccessibleForFree: l.isFree })),
      ],
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      {/* ───────── Header ───────── */}
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:pt-8">
          <nav className="flex flex-wrap items-center gap-1 text-sm text-muted" aria-label="المسار">
            <Link href={`/ministries/${cat.ministry.slug}`} className="hover:text-ink">{cat.ministry.shortName || cat.ministry.name}</Link>
            <ChevronLeft className="size-3.5" />
            <Link href={`/ministries/${cat.ministry.slug}?g=${cat.grade.slug}`} className="hover:text-ink">{cat.grade.shortName}</Link>
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px] lg:items-end">
            <div className="flex items-start gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white"><TrackIcon name={cat.icon} className="size-7" /></span>
              <div className="min-w-0">
                <h1 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{cat.name}</h1>
                <p className="mt-1.5 text-muted">{cat.description}</p>
                {cat.grade.salaryMin > 0 && (
                  <Link href={`/tracks/${cat.slug}?tab=concours`} className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-3 py-1 text-xs font-semibold text-ok hover:underline">
                    الأجر الصافي التقديري: {salaryLabel(cat.grade.salaryMin, cat.grade.salaryMax)} شهريا
                  </Link>
                )}
                {concours[0] && (
                  <Link href={`/concours/${concours[0].slug}`} className={cn("mt-2 ms-1 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold hover:underline", countdown(concours[0]).urgent ? "bg-warn-soft text-warn" : "bg-brand-50 text-brand-600")}>
                    <CalendarDays className="size-3.5" />{countdown(concours[0]).text}
                  </Link>
                )}
              </div>
            </div>

            {/* The one thing to do next */}
            {next && (
              <div className="rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="flex items-center gap-1.5 font-semibold text-brand-600"><Play className="size-3.5" />{bestOf(next.id) == null ? (done ? "الخطوة التالية" : "ابدأ من هنا") : "أعد المحور الأضعف"}</span>
                  {uid && <span className="tabular-nums">{done}/{cat.exams.length} منجزة</span>}
                </div>
                <p className="mt-2 line-clamp-2 font-semibold" dir="auto">{next.title}</p>
                <ButtonLink href={`/exam/${next.id}`} className="mt-3 w-full">ابدأ الامتحان<ArrowLeft className="size-4" /></ButtonLink>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Link href={`/training/mock/${cat.slug}`} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line text-sm font-medium hover:bg-subtle"><Timer className="size-4" />امتحان أبيض</Link>
                  <Link href="/plan" className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-line text-sm font-medium hover:bg-subtle"><CalendarRange className="size-4" />خطة المراجعة</Link>
                </div>
                {uid && cat.exams.length > 0 && (
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-subtle"><div className="h-full rounded-full bg-ok" style={{ width: `${(done / cat.exams.length) * 100}%` }} /></div>
                )}
              </div>
            )}
          </div>

          {/* Tabs */}
          <nav className="-mb-px mt-6 flex gap-1 overflow-x-auto" aria-label="أقسام التخصص">
            {tabs.map((t) => (
              <Link
                key={t.id}
                href={t.id === "exams" ? `/tracks/${slug}` : `/tracks/${slug}?tab=${t.id}`}
                aria-current={tab === t.id ? "page" : undefined}
                scroll={false}
                className={cn("shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition-colors", tab === t.id ? "border-brand-600 text-brand-600" : "border-transparent text-muted hover:text-ink")}
              >
                {t.label}
                {t.n != null && <span className={cn("ms-2 inline-grid min-w-5 place-items-center rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums", tab === t.id ? "bg-brand-600 text-white" : "bg-line text-muted")}>{t.n}</span>}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* ───────── Exams ───────── */}
        {tab === "exams" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px]">
            <div className="space-y-8">
              <ExamGroup title="اختبارات التخصص" text="أسئلة على نمط الاختبار الكتابي في هذا التخصص.">
                {own.map((e, i) => <ExamRow key={e.id} n={i + 1} e={e} open={open(e)} best={bestOf(e.id)} full={full} />)}
              </ExamGroup>
              {common.length > 0 && (
                <ExamGroup title="الاختبار العام المشترك" text="ثقافة عامة وتنظيم إداري: مشترك بين كل التخصصات.">
                  {common.map((e, i) => <ExamRow key={e.id} n={own.length + i + 1} e={e} open={open(e)} best={bestOf(e.id)} full={full} />)}
                </ExamGroup>
              )}
              {cat.exams.length === 0 && <p className="text-muted">لا توجد امتحانات بعد.</p>}
            </div>
            <aside className="space-y-3 text-sm">
              <p className="flex items-start gap-2 rounded-2xl bg-white p-4 text-muted ring-1 ring-line"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" />في كل محاولة تُسحب أسئلة جديدة من بنك الامتحان ويتغير ترتيب الأجوبة.</p>
              {!full && (
                <div className="rounded-2xl bg-ink p-4 text-white">
                  <p className="font-semibold">افتح كل امتحانات التخصص</p>
                  <p className="mt-1 text-white/75">اشتراك واحد لكل الوزارات والتخصصات والدروس.</p>
                  <Link href="/pricing" className="mt-3 inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:underline">عروض الاشتراك <ArrowLeft className="size-4" /></Link>
                </div>
              )}
            </aside>
          </div>
        )}

        {/* ───────── Lessons ───────── */}
        {tab === "lessons" && (
          cat.lessons.length ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {cat.lessons.map((l) => {
                const ok = l.isFree || full;
                const st = lessonStats(l.content);
                return (
                  <Link key={l.id} href={`/lesson/${l.id}`} className="group">
                    <div className="ring-glow flex h-full items-center gap-3 rounded-2xl border border-line bg-white p-4 transition-all group-hover:-translate-y-0.5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-600"><BookOpen className="size-5" /></span>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold" dir="auto">{l.title}</p>
                        <p className="text-sm text-muted">{st.points} نقطة · {st.minutes} د للقراءة</p>
                      </div>
                      {ok ? (l.isFree && !full ? <Badge tone="ok">مجاني</Badge> : <ChevronLeft className="size-4 text-muted" />) : <Lock className="size-4 text-muted" />}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <p className="text-muted">لا توجد دروس لهذا التخصص بعد. <Link href="/lessons" className="font-semibold text-brand-600 hover:underline">تصفح كل الدروس</Link></p>
          )
        )}

        {/* ───────── About the competition ───────── */}
        {tab === "concours" && (
          <div className="grid max-w-3xl gap-3">
            {concours.length > 0 && (
              <div className="mb-3">
                <h2 className="mb-2 font-semibold">المباريات المفتوحة والقادمة في هذا التخصص</h2>
                <ConcoursRows items={concours} />
              </div>
            )}
            {cat.targets && <Fact icon={<CalendarDays className="size-4" />} label="آخر إعلان" value={cat.targets} />}
            <Fact icon={<Briefcase className="size-4" />} label="الدرجة" value={`${cat.grade.name} · ${cat.grade.scale}`} />
            <Fact icon={<GraduationCap className="size-4" />} label="الشهادة المطلوبة" value={cat.grade.diploma} />
            {cat.grade.description && <Fact icon={<Info className="size-4" />} label="الاختبارات" value={cat.grade.description} />}
            <Fact icon={<Landmark className="size-4" />} label="الإدارة" value={cat.ministry.name} />
            <SalaryCard min={cat.grade.salaryMin} max={cat.grade.salaryMax} notes={[cat.grade.salaryNote, cat.salaryNote]} />
            <BenefitsList text={cat.ministry.benefits} title={`المنح والامتيازات في ${cat.ministry.shortName || cat.ministry.name}`} />
            <p className="mt-2 flex items-start gap-2 rounded-2xl bg-warn-soft p-4 text-sm leading-relaxed">
              <Info className="mt-0.5 size-4 shrink-0 text-warn" />
              المعلومات مبنية على آخر الإعلانات المنشورة، وقد تتغير من دورة إلى أخرى. تحقق من الإعلان الرسمي على بوابة التشغيل العمومي قبل الترشح.
            </p>
          </div>
        )}
      </div>
    </>
  );
}

/* ───────── Pieces ───────── */

function ExamGroup({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-semibold">{title}</h2>
      <p className="mb-3 text-sm text-muted">{text}</p>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">{children}</div>
    </section>
  );
}

function ExamRow({ n, e, open, best, full }: {
  n: number;
  e: { id: string; title: string; lang: string; durationMin: number; isFree: boolean; perAttempt: number; _count: { questions: number } };
  open: boolean;
  best: number | null;
  full: boolean;
}) {
  return (
    <Link href={open ? `/exam/${e.id}` : "/pricing"} className="group flex items-center gap-4 p-4 transition-colors hover:bg-subtle/70">
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl text-sm font-bold", best != null ? "bg-ok-soft text-ok" : open ? "bg-brand-50 text-brand-600" : "bg-subtle text-muted")}>
        {best != null ? <CheckCircle2 className="size-5" /> : open ? n : <Lock className="size-4" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-medium" dir="auto">{e.title}</p>
        <p className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-muted">
          <span>{perAttempt(e._count.questions, e.perAttempt)} سؤالا</span>
          <span>{e.durationMin} دقيقة</span>
          <span>{LANG_LABEL[e.lang]}</span>
        </p>
      </div>
      {best != null ? <Badge tone={scoreTone(best)} className="tabular-nums">{best}/20</Badge> : e.isFree && !full ? <Badge tone="ok">مجاني</Badge> : null}
      <ChevronLeft className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-x-0.5" />
    </Link>
  );
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600">{icon}</span>
      <div>
        <p className="text-xs text-muted">{label}</p>
        <p className="mt-0.5 font-medium">{value}</p>
      </div>
    </div>
  );
}
