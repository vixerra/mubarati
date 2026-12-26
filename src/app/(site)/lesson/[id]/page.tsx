import { ArrowLeft, ArrowRight, BookOpen, Clock3, Lightbulb, ListChecks, Lock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { LessonBody, lessonStats, parseLesson } from "~/components/lesson-body";
import { Badge, ButtonLink, Card } from "~/components/ui";
import { canAccess } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = await db.lesson.findUnique({ where: { id }, include: { category: { include: { ministry: true } } } });
  if (!lesson?.published || !lesson.category.published) notFound();
  const session = await auth();
  const open = await canAccess(session?.user?.id, lesson.isFree);
  const st = lessonStats(lesson.content);
  const sections = parseLesson(lesson.content).filter((b) => b.kind === "h");

  const [siblings, exam] = await Promise.all([
    db.lesson.findMany({ where: { categoryId: lesson.categoryId, published: true }, orderBy: { order: "asc" }, select: { id: true, title: true } }),
    db.exam.findFirst({ where: { categoryId: lesson.categoryId, published: true }, orderBy: { order: "asc" }, select: { id: true, title: true } }),
  ]);
  const idx = siblings.findIndex((s) => s.id === lesson.id);
  const next = siblings[idx + 1];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-14">
      <nav className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
        <Link href="/lessons" className="hover:text-ink">الدروس</Link>
        <ArrowLeft className="size-3.5" />
        <Link href={`/ministries/${lesson.category.ministry.slug}`} className="hover:text-ink">{lesson.category.ministry.shortName}</Link>
        <ArrowLeft className="size-3.5" />
        <Link href={`/tracks/${lesson.category.slug}`} className="hover:text-ink">{lesson.category.name}</Link>
      </nav>

      <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600"><BookOpen className="size-4" />درس للمراجعة</p>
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

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {exam && (
              <Card className="flex flex-col gap-3 p-5">
                <p className="text-sm text-muted">اختبر ما راجعته</p>
                <p className="font-semibold" dir="auto">{exam.title}</p>
                <ButtonLink href={`/exam/${exam.id}`} size="sm" className="self-start">ابدأ الامتحان <ArrowLeft className="size-4" /></ButtonLink>
              </Card>
            )}
            {next && (
              <Link href={`/lesson/${next.id}`} className="group">
                <Card className="flex h-full flex-col gap-3 p-5 transition-colors group-hover:border-brand-200">
                  <p className="text-sm text-muted">الدرس التالي</p>
                  <p className="font-semibold" dir="auto">{next.title}</p>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand-600">تابع <ArrowLeft className="size-4" /></span>
                </Card>
              </Link>
            )}
          </div>
        </>
      ) : (
        <Card className="mt-8 p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Lock className="size-6" /></span>
          <p className="mt-4 text-lg font-semibold">هذا الدرس للمشتركين</p>
          <p className="mt-1 text-muted">{st.points} نقطة أساسية{st.tips ? ` و${st.tips} نقاط مهمة للامتحان` : ""} في انتظارك.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <ButtonLink href="/pricing">عروض الاشتراك</ButtonLink>
            <ButtonLink href={`/tracks/${lesson.category.slug}`} variant="outline"><ArrowRight className="size-4" />الدروس المجانية</ButtonLink>
          </div>
        </Card>
      )}
    </div>
  );
}
