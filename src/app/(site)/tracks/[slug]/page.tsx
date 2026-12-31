import { ArrowLeft, BookOpen, Briefcase, Wallet, CalendarDays, Check, CheckCircle2, ChevronLeft, GraduationCap, Info, Landmark, Lock, CalendarRange, Ticket } from "lucide-react";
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
import { activePasses, activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { PassCard } from "~/components/pass-card";
import { GoalButton } from "~/components/goal-button";
import { passForSpecialty } from "~/server/passes";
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
  const [sub, admin, best, allConcours, reads, me] = await Promise.all([
    activeSubscription(uid),
    isAdmin(uid),
    uid ? db.attempt.groupBy({ by: ["examId"], where: { userId: uid, examId: { in: cat.exams.map((e) => e.id) } }, _max: { score: true } }) : Promise.resolve([]),
    getConcours(),
    uid ? db.lessonRead.findMany({ where: { userId: uid, lessonId: { in: cat.lessons.map((l) => l.id) } }, select: { lessonId: true } }) : Promise.resolve([]),
    uid ? db.user.findUnique({ where: { id: uid }, select: { goalCategoryId: true } }) : Promise.resolve(null),
  ]);
  const concours = allConcours.filter((c) => c.status !== "past" && c.specialties.some((s) => s.id === cat.id));
  const owned = !!sub || (await activePasses(uid)).some((p) => p.categoryIds.includes(cat.id));
  const full = owned || admin;
  // Admins see the offer too, so they can check it; only buyers don't
  const pass = owned ? null : await passForSpecialty(cat.slug);
  const passBlock = pass ? <div id="pass" className="scroll-mt-24"><PassCard plan={pass} signedIn={!!uid} /></div> : null;
  const bestOf = (id: string) => best.find((b) => b.examId === id)?._max.score ?? null;
  const done = cat.exams.filter((e) => bestOf(e.id) != null).length;

  // Exams shared by every specialty (flag set in the admin) are listed apart from the specialty's own
  const own = cat.exams.filter((e) => !e.isCommon);
  const common = cat.exams.filter((e) => e.isCommon);
  // Next step: the first open exam not attempted yet, else the weakest one
  const open = (e: (typeof cat.exams)[number]) => e.isFree || full;
  const next = cat.exams.find((e) => open(e) && bestOf(e.id) == null)
    ?? [...cat.exams].filter((e) => open(e)).sort((a, b) => (bestOf(a.id) ?? 0) - (bestOf(b.id) ?? 0))[0];

  // ───────── The 4-step plan ─────────
  const readIds = new Set(reads.map((r) => r.lessonId));
  const lessonsDone = cat.lessons.filter((l) => readIds.has(l.id)).length;
  const nextLesson = cat.lessons.find((l) => !readIds.has(l.id) && (l.isFree || full));
  const scores = cat.exams.map((e) => bestOf(e.id)).filter((x): x is number => x != null);
  const mean = scores.length ? Math.round((scores.reduce((s, x) => s + x, 0) / scores.length) * 10) / 10 : null;
  const step1Done = cat.lessons.length > 0 && lessonsDone === cat.lessons.length;
  const step2Done = cat.exams.length > 0 && done === cat.exams.length;
  // The step to work on: lessons first (unless an exam was already started), then exams, then the mock exam
  const current = !step1Done && done === 0 && nextLesson ? 1 : !step2Done && next ? 2 : 3;
  const examDay = concours[0]?.examDate ? new Date(concours[0].examDate).toLocaleDateString("en-CA", { timeZone: "Africa/Casablanca" }) : null;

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
      <section className="zellige-soft border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:pt-8">
          <nav className="flex flex-wrap items-center gap-1.5 text-[15px]" aria-label="المسار">
            <Link href={`/ministries/${cat.ministry.slug}`} className="rounded-full bg-subtle px-3 py-1 text-muted hover:text-ink">{cat.ministry.shortName || cat.ministry.name}</Link>
            <ChevronLeft className="size-4 text-muted" />
            <Link href={`/ministries/${cat.ministry.slug}?g=${cat.grade.slug}`} className="rounded-full bg-subtle px-3 py-1 text-muted hover:text-ink">{cat.grade.shortName}</Link>
            {uid && <span className="ms-auto flex items-center gap-2"><GoalButton categoryId={cat.id} date={examDay} isGoal={me?.goalCategoryId === cat.id} />{me?.goalCategoryId === cat.id && <Link href="/ministries" className="text-sm font-medium text-brand-600 hover:underline">بدّل</Link>}</span>}
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px] lg:items-center">
            <div className="fade-up flex items-start gap-4">
              <span className="grid size-16 shrink-0 place-items-center rounded-3xl bg-brand-600 text-white"><TrackIcon name={cat.icon} className="size-8" /></span>
              <div className="min-w-0">
                <h1 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{cat.name}</h1>
                <p className="mt-2 line-clamp-2 text-muted">{cat.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cat.grade.salaryMin > 0 && (
                    <Link href={`/tracks/${cat.slug}?tab=concours`} className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-3.5 py-1.5 text-sm font-medium text-ok hover:underline">
                      <Wallet className="size-4" />{salaryLabel(cat.grade.salaryMin, cat.grade.salaryMax)}
                    </Link>
                  )}
                  {concours[0] && (
                    <Link href={`/concours/${concours[0].slug}`} className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium hover:underline", countdown(concours[0]).urgent ? "bg-warn-soft text-warn" : "bg-brand-50 text-brand-700")}>
                      <CalendarDays className="size-4" />{countdown(concours[0]).text}
                    </Link>
                  )}
                  {pass && (
                    <a href="#pass" className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white hover:bg-brand-700">
                      <Ticket className="size-4" />باس المباراة بـ {pass.priceMad} درهم
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* The plan in 4 steps, with the one thing to do next */}
            <div className="fade-up delay-1 rounded-3xl border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
              <p className="mb-3 px-1 font-bold">خطتك في 4 مراحل</p>
              <ol className="space-y-2">
                <Step n={1} title="اقرأ الدروس" text={cat.lessons.length ? `${lessonsDone} من ${cat.lessons.length} درس` : "لا دروس بعد لهذا التخصص"} done={step1Done} current={current === 1} href={`/tracks/${slug}?tab=lessons`}>
                  {nextLesson && <ButtonLink href={`/lesson/${nextLesson.id}`} className="w-full bg-ink hover:bg-ink/90">{lessonsDone ? "الدرس التالي" : "ابدأ أول درس"}<ArrowLeft className="size-4" /></ButtonLink>}
                </Step>
                <Step n={2} title="تمرّن بالامتحانات" text={`${done} من ${cat.exams.length} امتحان${mean != null ? ` · معدلك ${mean}/20` : ""}`} done={step2Done} current={current === 2} href={`/tracks/${slug}`} progress={cat.exams.length ? done / cat.exams.length : 0}>
                  {next && <ButtonLink href={`/exam/${next.id}`} className="w-full bg-ink hover:bg-ink/90"><span className="truncate">{bestOf(next.id) == null ? "الامتحان التالي" : "أعد المحور الأضعف"}: {next.title}</span><ArrowLeft className="size-4 shrink-0" /></ButtonLink>}
                </Step>
                <Step n={3} title="امتحان أبيض كامل" text="نفس مدة المباراة وعدد أسئلتها" current={current === 3} href={`/training/mock/${cat.slug}`} />
                <Step n={4} title="الكتابي والشفوي" text="مواضيع مصححة وأسئلة الشفوي المتكررة" href="/training/written" extra={<Link href="/training/oral" className="text-sm font-medium text-brand-600 hover:underline">الشفوي</Link>} />
              </ol>
              <Link href="/plan" className="mt-3 flex items-center justify-center gap-1.5 rounded-xl py-2 text-sm font-medium text-muted hover:bg-subtle hover:text-ink"><CalendarRange className="size-4" />خطة مراجعة حسب الأيام المتبقية</Link>
              {passBlock && <div className="mt-3">{passBlock}</div>}
            </div>
          </div>

          {/* Tabs as a segmented control */}
          <nav className="mt-7 mb-5 flex w-full gap-1 overflow-x-auto rounded-2xl bg-subtle p-1.5 sm:w-fit" aria-label="أقسام التخصص">
            {tabs.map((t) => (
              <Link
                key={t.id}
                href={t.id === "exams" ? `/tracks/${slug}` : `/tracks/${slug}?tab=${t.id}`}
                aria-current={tab === t.id ? "page" : undefined}
                scroll={false}
                className={cn("flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-[15px] font-medium whitespace-nowrap transition-all sm:flex-none sm:gap-2 sm:px-5 sm:text-base", tab === t.id ? "bg-white text-ink shadow-[var(--shadow-card)]" : "text-muted hover:text-ink")}
              >
                {t.label}
                {t.n != null && <span className={cn("grid min-w-6 place-items-center rounded-full px-1.5 text-xs leading-6 tabular-nums", tab === t.id ? "bg-brand-600 text-white" : "bg-white text-muted")}>{t.n}</span>}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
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
            <aside className="space-y-3">
              <p className="flex items-start gap-2 rounded-3xl bg-white p-5 text-muted ring-1 ring-line"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" />في كل محاولة تُسحب أسئلة جديدة من بنك الامتحان ويتغير ترتيب الأجوبة.</p>
              {!full && (
                <div className="rounded-3xl bg-ink p-5 text-white">
                  <p className="font-semibold">{pass ? "أو افتح كل التخصصات" : "افتح كل امتحانات التخصص"}</p>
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
                    <div className="lift flex h-full items-center gap-4 rounded-3xl border border-line bg-white p-5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-amber-50 text-amber-600"><BookOpen className="size-6" /></span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[17px] leading-snug font-semibold" dir="auto">{l.title}</p>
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

function Step({ n, title, text, done, current, href, progress, extra, children }: {
  n: number; title: string; text: string; done?: boolean; current?: boolean; href: string; progress?: number; extra?: ReactNode; children?: ReactNode;
}) {
  return (
    <li className={cn("rounded-2xl p-3", current ? "bg-brand-50/60 ring-2 ring-brand-600" : "bg-subtle/60")}>
      <div className="flex items-center gap-3">
        <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-[15px] font-bold", done ? "bg-brand-600 text-white" : current ? "bg-white text-brand-700" : "bg-white text-muted")}>
          {done ? <Check className="size-5" strokeWidth={2.6} /> : n}
        </span>
        <Link href={href} className="min-w-0 flex-1">
          <span className="block font-semibold">{n}. {title}</span>
          <span className="block truncate text-sm text-muted">{text}</span>
        </Link>
        {extra}
        {done ? <span className="text-xs font-semibold text-brand-700">مكتمل</span> : <Link href={href} aria-label={title} className="text-muted"><ChevronLeft className="size-4" /></Link>}
      </div>
      {current && progress != null && progress > 0 && <div className="mt-3 h-2 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-brand-600" style={{ width: `${progress * 100}%` }} /></div>}
      {current && children && <div className="mt-3">{children}</div>}
    </li>
  );
}

function ExamGroup({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mb-4 text-muted">{text}</p>
      <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">{children}</div>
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
    <Link href={open ? `/exam/${e.id}` : "/pricing"} className="group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-subtle/70 sm:gap-4 sm:px-5">
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-2xl font-bold sm:size-11", best != null ? "bg-ok-soft text-ok" : open ? "bg-brand-50 text-brand-600" : "bg-subtle text-muted")}>
        {best != null ? <CheckCircle2 className="size-5" /> : open ? n : <Lock className="size-4" />}
      </span>
      <div className="min-w-0 flex-1">
        <p className="line-clamp-2 text-base leading-snug font-medium sm:text-[17px]" dir="auto">{e.title}</p>
        <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-muted">
          <span>{perAttempt(e._count.questions, e.perAttempt)} سؤالا</span>
          <span>{e.durationMin} دقيقة</span>
          <span>{LANG_LABEL[e.lang]}</span>
        </p>
      </div>
      {best != null ? <Badge tone={scoreTone(best)} className="tabular-nums">{best}/20</Badge> : e.isFree && !full ? <Badge tone="ok">مجاني</Badge> : null}
      <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-subtle text-muted transition-colors group-hover:bg-brand-600 group-hover:text-white sm:grid"><ChevronLeft className="size-4" /></span>
    </Link>
  );
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-4 rounded-3xl border border-line bg-white p-5">
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">{icon}</span>
      <div>
        <p className="text-sm text-muted">{label}</p>
        <p className="mt-0.5 font-medium">{value}</p>
      </div>
    </div>
  );
}
