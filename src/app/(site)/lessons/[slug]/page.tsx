import { ArrowLeft, BookOpen, Check, CheckCircle2, ChevronDown, Clock3, FileQuestion, Lightbulb, Lock, Network, PlayCircle, Smartphone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { courseTint, ProgressBar } from "~/components/course-card";
import { parseLesson } from "~/components/lesson-body";
import { MinistryMark } from "~/components/ministry-mark";
import { ButtonLink } from "~/components/ui";
import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { activePasses, activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { PassCard } from "~/components/pass-card";
import { passForSpecialty } from "~/server/passes";
import { duration, getCourses, nextLesson } from "~/server/courses";
import { db } from "~/server/db";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = await db.category.findUnique({ where: { slug }, select: { name: true, grade: { select: { name: true } }, ministry: { select: { name: true } } } });
  if (!c) return {};
  const title = `مسار دروس ${c.name}: ${c.grade.name}`;
  return { title, description: `كل دروس تخصص ${c.name} لمباراة ${c.grade.name} (${c.ministry.name}) في مسار واحد مرتب، مع المخططات ونقاط الامتحان.`, alternates: { canonical: `/lessons/${slug}` } };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await auth();
  const uid = session?.user?.id;
  const [[c], sub, admin] = await Promise.all([getCourses(uid, { slug }), activeSubscription(uid), isAdmin(uid)]);
  if (!c) notFound();
  const full = !!sub || admin || (await activePasses(uid)).some((p) => p.categorySlugs.includes(slug));
  const pass = full ? null : await passForSpecialty(slug);

  const [exams, contents] = await Promise.all([
    db.exam.findMany({ where: { category: { slug }, published: true }, orderBy: { order: "asc" }, take: 3, select: { id: true, title: true, _count: { select: { questions: true } } } }),
    db.lesson.findMany({ where: { id: { in: c.lessons.map((l) => l.id) } }, select: { id: true, content: true } }),
  ]);
  const sectionsOf = new Map(contents.map((x) => [x.id, parseLesson(x.content).flatMap((b) => (b.kind === "h" ? [b.text] : []))]));
  const pct = (c.done / c.lessons.length) * 100;
  const next = nextLesson(c);
  const started = c.done > 0;

  return (
    <>
      {/* Course header */}
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:py-10 lg:grid-cols-[1fr_340px]">
          <div className="min-w-0">
            <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
              <Link href="/lessons" className="hover:text-ink">الدروس</Link>
              <ArrowLeft className="size-3.5" />
              <Link href={`/lessons?m=${c.ministry.slug}`} className="hover:text-ink">{c.ministry.shortName || c.ministry.name}</Link>
              <ArrowLeft className="size-3.5" />
              <Link href={`/lessons?m=${c.ministry.slug}&g=${c.grade.slug}`} className="hover:text-ink">{c.grade.shortName || c.grade.name}</Link>
            </nav>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-600">
              <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="sm" tone="soft" className="!size-6 !rounded-md !p-0.5" />
              مسار دروس · {c.grade.name}
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">{c.name}</h1>
            {c.description && <p className="mt-3 max-w-2xl text-muted">{c.description}</p>}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5"><BookOpen className="size-4" />{c.lessons.length} دروس</span>
              <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" />{duration(c.minutes)}</span>
              {c.diagrams > 0 && <span className="inline-flex items-center gap-1.5"><Network className="size-4" />{c.diagrams} مخطط</span>}
              {c.tips > 0 && <span className="inline-flex items-center gap-1.5"><Lightbulb className="size-4 text-sun" />{c.tips} نقطة مهمة للامتحان</span>}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 lg:grid-cols-[1fr_340px]">
        {/* Side card (first on phones) */}
        <aside className="lg:col-start-2 lg:row-start-1">
          <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] lg:sticky lg:top-20 lg:-mt-48">
            <div className={cn("relative hidden h-36 items-center justify-center lg:flex", courseTint(c.slug))}>
              <span className="zellige-soft absolute inset-0 opacity-60" aria-hidden />
              <TrackIcon name={c.icon} className="relative size-14" />
            </div>
            <div className="p-5">
              {started ? (
                <>
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="font-semibold">تقدمك</span>
                    <span className="tabular-nums text-muted">{Math.round(pct)}%</span>
                  </div>
                  <ProgressBar value={pct} className="mt-2" />
                  <p className="mt-1.5 text-xs text-muted">{c.done} من {c.lessons.length} دروس مقروءة</p>
                </>
              ) : (
                <p className="text-sm text-muted">{c.free ? `${c.free} ${c.free === 1 ? "درس مجاني" : "دروس مجانية"} للبدء` : "ابدأ بالدرس الأول"}</p>
              )}
              <ButtonLink href={`/lesson/${next.id}`} className="mt-4 w-full justify-center">
                <PlayCircle className="size-5" />{c.done === c.lessons.length ? "راجع المسار" : started ? "تابع التعلم" : "ابدأ المسار"}
              </ButtonLink>
              {!full && c.free < c.lessons.length && !pass && (
                <ButtonLink href="/pricing" variant="outline" className="mt-2 w-full justify-center">افتح كل الدروس</ButtonLink>
              )}
              {pass && c.free < c.lessons.length && <div className="mt-3"><PassCard plan={pass} signedIn={!!uid} /></div>}
              <ul className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm text-muted">
                <li className="flex items-center gap-2"><BookOpen className="size-4 text-brand-600" />{c.lessons.length} دروس مختصرة</li>
                {c.diagrams > 0 && <li className="flex items-center gap-2"><Network className="size-4 text-brand-600" />{c.diagrams} مخططات توضيحية</li>}
                {exams.length > 0 && <li className="flex items-center gap-2"><FileQuestion className="size-4 text-brand-600" />امتحانات مصححة للتطبيق</li>}
                <li className="flex items-center gap-2"><Smartphone className="size-4 text-brand-600" />على الهاتف والحاسوب</li>
              </ul>
            </div>
          </div>
        </aside>

        <div className="min-w-0 space-y-10 lg:row-start-1">
          {/* What you'll learn */}
          <section className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h2 className="text-lg font-bold">ما ستتعلمه</h2>
            <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {c.lessons.slice(0, 8).map((l) => (
                <li key={l.id} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-ok" /><span dir="auto">{l.title}</span></li>
              ))}
            </ul>
          </section>

          {/* Syllabus */}
          <section>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-bold">محتوى المسار</h2>
              <span className="text-sm text-muted">{c.lessons.length} دروس · {duration(c.minutes)}</span>
            </div>
            <ol className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
              {c.lessons.map((l, i) => {
                const open = l.isFree || full;
                const secs = sectionsOf.get(l.id) ?? [];
                return (
                  <li key={l.id}>
                    <details className="group" open={l.id === next.id && started}>
                      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 hover:bg-subtle [&::-webkit-details-marker]:hidden">
                        <span className={cn("grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold tabular-nums", l.done ? "bg-ok text-white" : "bg-subtle text-muted")}>
                          {l.done ? <Check className="size-4" /> : i + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium" dir="auto">{l.title}</span>
                          <span className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-muted">
                            <span>{duration(l.minutes)}</span>
                            {l.diagrams > 0 && <span>{l.diagrams} مخطط</span>}
                            {l.isFree && !full && <span className="font-medium text-ok">مجاني</span>}
                          </span>
                        </span>
                        {!open && <Lock className="size-4 shrink-0 text-muted" />}
                        <ChevronDown className="size-4 shrink-0 text-muted transition-transform group-open:rotate-180" />
                      </summary>
                      <div className="border-t border-line bg-subtle/60 px-4 py-3 ps-15">
                        {secs.length > 0 && (
                          <ul className="mb-3 space-y-1 text-sm text-muted" dir="auto">
                            {secs.map((s, k) => <li key={k} className="flex gap-2"><span className="text-line">•</span>{s}</li>)}
                          </ul>
                        )}
                        <Link href={`/lesson/${l.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
                          {open ? (l.done ? "أعد القراءة" : "افتح الدرس") : "معاينة الدرس"}<ArrowLeft className="size-4" />
                        </Link>
                      </div>
                    </details>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Practice */}
          {exams.length > 0 && (
            <section>
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-bold">طبّق ما تعلمته</h2>
                <Link href={`/tracks/${c.slug}`} className="text-sm font-semibold text-brand-600 hover:underline">كل الامتحانات</Link>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {exams.map((e) => (
                  <Link key={e.id} href={`/exam/${e.id}`} className="lift flex flex-col gap-2 rounded-2xl border border-line bg-white p-4">
                    <CheckCircle2 className="size-5 text-brand-600" />
                    <span className="line-clamp-2 text-sm font-semibold" dir="auto">{e.title}</span>
                    <span className="mt-auto text-xs text-muted">{e._count.questions} سؤالا</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
