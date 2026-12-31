import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, Clock3, Lightbulb, ListChecks, Lock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { LessonBody, lessonStats, parseLesson } from "~/components/lesson-body";
import { abs, clip, lessonExcerpt, lessonPreview, SITE_URL } from "~/lib/site";
import { canonicalLessonId } from "~/server/seo";
import { Badge, ButtonLink, Card } from "~/components/ui";
import { canAccess } from "~/server/access";
import { auth } from "~/server/auth";
import { PassCard } from "~/components/pass-card";
import { passForSpecialty } from "~/server/passes";
import { db } from "~/server/db";
import { ProgressBar } from "~/components/course-card";
import { duration, getCourses, markRead } from "~/server/courses";
import { cn } from "~/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const l = await db.lesson.findUnique({ where: { id }, select: { title: true, content: true, lang: true, published: true, category: { select: { name: true, grade: { select: { shortName: true } }, ministry: { select: { shortName: true } } } } } });
  if (!l?.published) return {};
  const canonical = `/lesson/${await canonicalLessonId(l.title, id)}`;
  const title = `${l.title}: ملخص للمراجعة`;
  const description = clip(`درس للتحضير لمباراة ${l.category.grade.shortName} ${l.category.name} (${l.category.ministry.shortName}). ${lessonExcerpt(l.content, 300)}`);
  return { title, description, alternates: { canonical }, openGraph: { type: "article", title, description, url: canonical } };
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = await db.lesson.findUnique({ where: { id }, include: { category: { include: { ministry: true } } } });
  if (!lesson?.published || !lesson.category.published) notFound();
  const session = await auth();
  const open = await canAccess(session?.user?.id, lesson.isFree, lesson.categoryId);
  const pass = open ? null : await passForSpecialty(lesson.category.slug);
  const st = lessonStats(lesson.content);
  const sections = parseLesson(lesson.content).filter((b) => b.kind === "h");

  const uid = session?.user?.id;
  if (uid && open) await markRead(uid, lesson.title).catch(() => undefined);
  const [[course], exam] = await Promise.all([
    getCourses(uid, { slug: lesson.category.slug }),
    db.exam.findFirst({ where: { categoryId: lesson.categoryId, published: true }, orderBy: { order: "asc" }, select: { id: true, title: true } }),
  ]);
  const siblings = course?.lessons ?? [];
  const idx = siblings.findIndex((s) => s.id === lesson.id);
  const next = siblings[idx + 1];
  const prev = idx > 0 ? siblings[idx - 1] : undefined;
  const done = siblings.filter((s) => s.done).length;
  const syllabus = (
    <ol className="space-y-0.5">
      {siblings.map((s, i) => (
        <li key={s.id}>
          <Link href={`/lesson/${s.id}`} className={cn("flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm", s.id === lesson.id ? "bg-brand-50 font-semibold text-brand-700" : "text-muted hover:bg-subtle hover:text-ink")}>
            <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-xs tabular-nums", s.done ? "bg-ok text-white" : s.id === lesson.id ? "bg-brand-600 text-white" : "bg-subtle")}>{s.done && s.id !== lesson.id ? <Check className="size-3.5" /> : i + 1}</span>
            <span className="min-w-0 flex-1 truncate" dir="auto">{s.title}</span>
            <span className="shrink-0 text-xs">{duration(s.minutes)}</span>
          </Link>
        </li>
      ))}
    </ol>
  );

  const ld = [
    breadcrumb([["مباراتي", SITE_URL], [lesson.category.ministry.name, abs(`/ministries/${lesson.category.ministry.slug}`)], [lesson.category.name, abs(`/tracks/${lesson.category.slug}`)], [lesson.title, abs(`/lesson/${lesson.id}`)]]),
    {
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: lesson.title,
      description: lessonExcerpt(lesson.content, 300),
      inLanguage: lesson.lang,
      learningResourceType: "summary",
      educationalUse: "exam preparation",
      timeRequired: `PT${st.minutes}M`,
      isAccessibleForFree: lesson.isFree,
      dateModified: lesson.updatedAt.toISOString(),
      url: abs(`/lesson/${lesson.id}`),
      provider: { "@type": "EducationalOrganization", "@id": `${SITE_URL}/#org`, name: "مباراتي", url: SITE_URL },
    },
  ];

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:py-10 lg:grid-cols-[1fr_300px]">
      <JsonLd data={ld} />
      {/* Course syllabus */}
      <aside className="lg:col-start-2 lg:row-start-1">
        <div className="rounded-2xl border border-line bg-white lg:sticky lg:top-20">
          <div className="p-4">
            <Link href={`/lessons/${lesson.category.slug}`} className="text-xs text-muted hover:text-brand-600">مسار الدروس</Link>
            <p className="mt-0.5 font-bold leading-snug"><Link href={`/lessons/${lesson.category.slug}`} className="hover:text-brand-600">{lesson.category.name}</Link></p>
            <ProgressBar value={siblings.length ? (done / siblings.length) * 100 : 0} className="mt-3" />
            <p className="mt-1.5 text-xs text-muted">{done}/{siblings.length} دروس مقروءة{uid ? "" : " · سجّل الدخول لحفظ تقدمك"}</p>
          </div>
          <details className="group border-t border-line lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between p-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">الدرس {idx + 1} من {siblings.length} · كل الدروس<ChevronDown className="size-4 transition-transform group-open:rotate-180" /></summary>
            <div className="max-h-80 overflow-y-auto px-2 pb-3">{syllabus}</div>
          </details>
          <div className="hidden max-h-[60vh] overflow-y-auto border-t border-line p-2 lg:block">{syllabus}</div>
        </div>
      </aside>

      <article className="min-w-0 lg:row-start-1">
      <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <Link href="/lessons" className="hover:text-ink">الدروس</Link>
        <ArrowLeft className="size-3.5" />
        <Link href={`/lessons?m=${lesson.category.ministry.slug}`} className="hover:text-ink">{lesson.category.ministry.shortName}</Link>
        <ArrowLeft className="size-3.5" />
        <Link href={`/lessons/${lesson.category.slug}`} className="hover:text-ink">{lesson.category.name}</Link>
      </nav>

      <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600"><BookOpen className="size-4" />الدرس {idx + 1} من {siblings.length}</p>
      <h1 className="mt-1 text-3xl leading-snug font-bold tracking-tight" dir="auto">{lesson.title}</h1>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4" />{st.minutes} د للقراءة</span>
        <span className="inline-flex items-center gap-1.5"><ListChecks className="size-4" />{st.points} نقطة أساسية</span>
        {st.tips > 0 && <span className="inline-flex items-center gap-1.5"><Lightbulb className="size-4 text-sun" />{st.tips} نقاط مهمة للامتحان</span>}
        {lesson.isFree && <Badge tone="ok">مجاني</Badge>}
      </div>

      {open ? (
        <>
          {sections.length > 1 && (
            <div className="mt-6 rounded-xl bg-subtle p-4 text-sm">
              <p className="mb-2 font-semibold">محتوى الدرس</p>
              <ol className="list-inside list-decimal space-y-1 text-muted" dir="auto">{sections.map((s, i) => <li key={i}>{s.kind === "h" && s.text}</li>)}</ol>
            </div>
          )}
          <div className="mt-6"><LessonBody content={lesson.content} lang={lesson.lang} /></div>

          <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-5">
            {prev ? <ButtonLink href={`/lesson/${prev.id}`} variant="outline" size="sm"><ArrowRight className="size-4" />السابق</ButtonLink> : <span />}
            {next ? <ButtonLink href={`/lesson/${next.id}`} size="sm">الدرس التالي<ArrowLeft className="size-4" /></ButtonLink> : <ButtonLink href={`/lessons/${lesson.category.slug}`} size="sm">أنهيت المسار<Check className="size-4" /></ButtonLink>}
          </div>
          <div className="mt-6">
            {exam && (
              <Card className="flex flex-col gap-3 p-5">
                <p className="text-sm text-muted">اختبر ما راجعته</p>
                <p className="font-semibold" dir="auto">{exam.title}</p>
                <ButtonLink href={`/exam/${exam.id}`} size="sm" className="self-start">ابدأ الامتحان <ArrowLeft className="size-4" /></ButtonLink>
              </Card>
            )}
          </div>
        </>
      ) : (
        <>
          {sections.length > 1 && (
            <div className="mt-6 rounded-xl bg-subtle p-4 text-sm">
              <p className="mb-2 font-semibold">محتوى الدرس</p>
              <ol className="list-inside list-decimal space-y-1 text-muted" dir="auto">{sections.map((s, i) => <li key={i}>{s.kind === "h" && s.text}</li>)}</ol>
            </div>
          )}
          {/* Public preview: the first key points, faded out */}
          <div className="mt-6 max-h-80 overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent)]" aria-label="مقتطف من الدرس">
            <LessonBody content={lessonPreview(lesson.content)} lang={lesson.lang} />
          </div>
        <Card className="mt-4 p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Lock className="size-6" /></span>
          <p className="mt-4 text-lg font-semibold">هذا الدرس للمشتركين</p>
          <p className="mt-1 text-muted">{st.points} نقطة أساسية{st.tips ? ` و${st.tips} نقاط مهمة للامتحان` : ""} في انتظارك.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <ButtonLink href="/pricing">عروض الاشتراك</ButtonLink>
            <ButtonLink href={`/lessons/${lesson.category.slug}`} variant="outline"><ArrowRight className="size-4" />الدروس المجانية</ButtonLink>
          </div>
        </Card>
        {pass && <div className="mx-auto mt-4 max-w-md text-start"><PassCard plan={pass} signedIn={!!session?.user} /></div>}
        </>
      )}
      </article>
    </div>
  );
}
