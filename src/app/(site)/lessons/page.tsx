import { ArrowLeft, BookOpen, Clock3, GraduationCap, LayoutGrid, Lock, PlayCircle, Search, X } from "lucide-react";
import Link from "next/link";

import { CourseCard, ProgressBar } from "~/components/course-card";
import { MinistryMark } from "~/components/ministry-mark";
import { cn } from "~/lib/utils";
import { activePasses, activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { duration, getCourses, nextLesson, type Course } from "~/server/courses";

export const metadata = {
  title: "الدروس: مسارات تعلّم لكل تخصص في مباريات الوظيفة العمومية",
  description: "مسارات دروس مرتبة حسب الوزارة والدرجة والتخصص: ملخصات بالمخططات، نقاط مهمة للامتحان، وتتبع تقدمك درسا بدرس.",
  alternates: { canonical: "/lessons" },
};

type SP = { m?: string; g?: string; q?: string };

export default async function LessonsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const { m, g, q } = await searchParams;
  const session = await auth();
  const uid = session?.user?.id;
  const [all, sub, admin, passes] = await Promise.all([getCourses(uid), activeSubscription(uid), isAdmin(uid), activePasses(uid)]);
  const full = !!sub || admin;
  // Specialties opened by a concours pass
  const passSlugs = passes.flatMap((x) => x.categorySlugs);

  // Categories (ministries) and their grades, from the courses themselves
  const ministries = [...new Map(all.map((c) => [c.ministry.slug, c.ministry])).values()].map((mi) => ({
    ...mi,
    courses: all.filter((c) => c.ministry.slug === mi.slug).length,
  }));
  const current = ministries.find((x) => x.slug === m);
  const inMinistry = current ? all.filter((c) => c.ministry.slug === current.slug) : [];
  const grades = [...new Map(inMinistry.map((c) => [c.grade.slug, c.grade])).values()];
  const shown = current ? inMinistry.filter((c) => !g || c.grade.slug === g) : [];

  const inProgress = all.filter((c) => c.done > 0 && c.done < c.lessons.length).sort((a, b) => (b.lastRead?.getTime() ?? 0) - (a.lastRead?.getTime() ?? 0)).slice(0, 3);
  const totalLessons = new Set(all.flatMap((c) => c.lessons.map((l) => l.title))).size;
  const totalMinutes = all.reduce((a, c) => a + c.minutes, 0);

  // Search: courses by name, lessons by title
  const needle = q?.trim().toLowerCase();
  const courseHits = needle ? all.filter((c) => `${c.name} ${c.ministry.name} ${c.grade.name}`.toLowerCase().includes(needle)) : [];
  const lessonHits = needle
    ? [...new Map(all.flatMap((c) => c.lessons.filter((l) => l.title.toLowerCase().includes(needle)).map((l) => [l.title, { l, c }] as const))).values()].slice(0, 30)
    : [];

  const href = (p: SP) => {
    const s = new URLSearchParams();
    if (p.m) s.set("m", p.m);
    if (p.g) s.set("g", p.g);
    if (p.q) s.set("q", p.q);
    const qs = s.toString();
    return qs ? `/lessons?${qs}` : "/lessons";
  };

  return (
    <>
      {/* Header */}
      <section className="zellige-soft border-b border-line bg-subtle">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600"><GraduationCap className="size-4" />أكاديمية مباراتي</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">تعلّم بالمسارات، درسا بدرس</h1>
          <p className="mt-2 max-w-2xl text-muted">لكل تخصص مسار دروس مرتب: ملخصات قصيرة بالمخططات ونقاط مهمة للامتحان، ونحفظ تقدمك.</p>

          <form className="mt-5 flex max-w-xl gap-2" action="/lessons">
            <label className="relative flex-1">
              <span className="sr-only">ابحث عن مسار أو درس</span>
              <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input name="q" defaultValue={q} placeholder="ابحث عن مسار أو درس: الدستور، TVA، SQL..." className="h-11 w-full rounded-xl border border-line bg-white ps-9 pe-3 text-base shadow-sm outline-none focus:border-brand-500" />
            </label>
            <button className="h-11 rounded-xl bg-brand-600 px-5 font-medium text-white hover:bg-brand-700">بحث</button>
          </form>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5"><LayoutGrid className="size-4 text-brand-600" /><b className="text-ink">{all.length}</b> مسارا</span>
            <span className="inline-flex items-center gap-1.5"><BookOpen className="size-4 text-brand-600" /><b className="text-ink">{totalLessons}</b> درسا</span>
            <span className="inline-flex items-center gap-1.5"><Clock3 className="size-4 text-brand-600" /><b className="text-ink">{Math.round(totalMinutes / 60)}</b> ساعة من المحتوى</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Continue learning */}
        {!needle && !current && inProgress.length > 0 && (
          <section className="mb-10">
            <h2 className="mb-4 text-xl font-bold">تابع من حيث توقفت</h2>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {inProgress.map((c) => <ContinueCard key={c.slug} c={c} />)}
            </div>
          </section>
        )}

        {needle ? (
          <SearchResults q={q!} courses={courseHits} lessons={lessonHits} full={full} passSlugs={passSlugs} clear={href({ m, g })} />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[230px_1fr]">
            {/* Categories */}
            <aside className="lg:sticky lg:top-20 lg:self-start">
              <h2 className="mb-2 hidden text-sm font-semibold text-muted lg:block">التصنيفات</h2>
              <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0" aria-label="الوزارات">
                <CatLink href="/lessons" active={!current} label="كل المسارات" count={all.length} />
                {ministries.map((x) => (
                  <CatLink key={x.slug} href={href({ m: x.slug })} active={current?.slug === x.slug} label={x.shortName || x.name} count={x.courses}
                    mark={<MinistryMark logo={x.logo} icon={x.icon} name={x.name} size="sm" tone="soft" className="!size-6 !rounded-md !p-0.5" />} />
                ))}
              </nav>
            </aside>

            <div className="min-w-0">
              {current ? (
                <>
                  <div className="mb-5 flex items-center gap-3">
                    <MinistryMark logo={current.logo} icon={current.icon} name={current.name} size="md" />
                    <div className="min-w-0">
                      <h2 className="text-xl font-bold">{current.name}</h2>
                      <p className="text-sm text-muted">{inMinistry.length} مسارا · {grades.length} درجات</p>
                    </div>
                  </div>
                  {grades.length > 1 && (
                    <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1">
                      <Pill href={href({ m })} active={!g}>كل الدرجات</Pill>
                      {grades.map((x) => <Pill key={x.slug} href={href({ m, g: x.slug })} active={g === x.slug}>{x.shortName || x.name}</Pill>)}
                    </div>
                  )}
                  {g ? (
                    <Grid courses={shown} showMinistry={false} />
                  ) : (
                    grades.map((gr) => (
                      <section key={gr.slug} className="mb-10">
                        <h3 className="mb-3 text-base font-bold">{gr.name}</h3>
                        <Grid courses={inMinistry.filter((c) => c.grade.slug === gr.slug)} showMinistry={false} />
                      </section>
                    ))
                  )}
                </>
              ) : (
                ministries.map((mi) => {
                  const list = all.filter((c) => c.ministry.slug === mi.slug);
                  return (
                    <section key={mi.slug} className="mb-10">
                      <div className="mb-3 flex items-center gap-2">
                        <MinistryMark logo={mi.logo} icon={mi.icon} name={mi.name} size="sm" tone="soft" />
                        <h2 className="min-w-0 truncate text-lg font-bold">{mi.name}</h2>
                        {list.length > 1 && (
                          <Link href={href({ m: mi.slug })} className="ms-auto inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
                            الكل ({list.length})<ArrowLeft className="size-4" />
                          </Link>
                        )}
                      </div>
                      {/* Carousel row: swipe on phones, scroll on desktop */}
                      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] lg:mx-0 lg:px-0">
                        {list.slice(0, 8).map((c) => (
                          <div key={c.slug} className="w-[76%] shrink-0 snap-start sm:w-[260px]"><CourseCard c={c} showMinistry={false} /></div>
                        ))}
                      </div>
                    </section>
                  );
                })
              )}
            </div>
          </div>
        )}
        <div className="mt-14 space-y-8 border-t border-line pt-8 leading-8">
        <section>
          <h2 className="text-xl font-bold">كيف تراجع بالدروس؟</h2>
          <p className="mt-2 text-muted">الدروس مرتبة في مسارات: لكل تخصص مسار يجمع المحاور التي تتكرر في مباريات الوزارة والدرجة. اقرأ الدرس في جلسة واحدة، ثم اجتز مباشرة امتحان نفس المحور لتثبيت المعلومات، وعد إلى الدرس عند كل خطأ. يحفظ التقدم تلقائيا، فتجد في أعلى الصفحة الدروس التي بدأتها لتتابع من حيث توقفت.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold">ماذا يتضمن كل درس؟</h2>
          <p className="mt-2 text-muted">يلخص الدرس ما يجب معرفته يوم المباراة: التعاريف، والنصوص القانونية بأرقامها وتواريخها، والمؤسسات ومهامها، وأمثلة محلولة في المواد التقنية. كل درس مكتوب بلغة الامتحان، بالعربية أو بالفرنسية، ويحين عند تغير نص قانوني أو نظام مباراة. ويمكنك البحث بكلمة أو تصفية الدروس حسب الوزارة لتصل بسرعة إلى ما تحتاجه.</p>
        </section>
        </div>
      </div>
    </>
  );
}

function Grid({ courses, showMinistry = true }: { courses: Course[]; showMinistry?: boolean }) {
  if (!courses.length) return <p className="py-10 text-center text-muted">لا توجد مسارات هنا بعد.</p>;
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {courses.map((c) => <CourseCard key={c.slug} c={c} showMinistry={showMinistry} />)}
    </div>
  );
}

function ContinueCard({ c }: { c: Course }) {
  const next = nextLesson(c);
  const pct = (c.done / c.lessons.length) * 100;
  return (
    <Link href={`/lesson/${next.id}`} className="group">
      <article className="lift flex h-full flex-col gap-3 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white"><PlayCircle className="size-6" /></span>
          <div className="min-w-0">
            <p className="truncate text-xs text-muted">{c.ministry.shortName || c.ministry.name} · {c.grade.shortName || c.grade.name}</p>
            <p className="truncate font-bold">{c.name}</p>
          </div>
        </div>
        <ProgressBar value={pct} />
        <p className="truncate text-sm"><span className="text-muted">التالي: </span><span dir="auto">{next.title}</span></p>
      </article>
    </Link>
  );
}

function SearchResults({ q, courses, lessons, full, passSlugs, clear }: { q: string; courses: Course[]; lessons: { l: Course["lessons"][number]; c: Course }[]; full: boolean; passSlugs: string[]; clear: string }) {
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted">
        <span>نتائج البحث عن</span>
        <Link href={clear} className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-1 text-ink hover:bg-line">«{q}»<X className="size-3.5" /></Link>
      </div>
      {courses.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-3 text-lg font-bold">المسارات · {courses.length}</h2>
          <Grid courses={courses} />
        </section>
      )}
      <section>
        <h2 className="mb-3 text-lg font-bold">الدروس · {lessons.length}</h2>
        {lessons.length ? (
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {lessons.map(({ l, c }) => (
              <li key={l.id}>
                <Link href={`/lesson/${l.id}`} className="flex items-center gap-3 p-4 hover:bg-subtle">
                  <BookOpen className="size-5 shrink-0 text-brand-600" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium" dir="auto">{l.title}</p>
                    <p className="truncate text-xs text-muted">{c.name} · {c.ministry.shortName || c.ministry.name}</p>
                  </div>
                  <span className="shrink-0 text-xs text-muted">{duration(l.minutes)}</span>
                  {!l.isFree && !full && !passSlugs.includes(c.slug) && <Lock className="size-4 shrink-0 text-muted" />}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="py-8 text-center text-muted">لا توجد دروس مطابقة.</p>
        )}
      </section>
    </div>
  );
}

function CatLink({ href, active, label, count, mark }: { href: string; active: boolean; label: string; count: number; mark?: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      className={cn(
        "inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors lg:rounded-xl lg:px-3",
        active ? "bg-brand-600 text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink lg:bg-transparent lg:ring-0 lg:hover:bg-subtle",
      )}
    >
      <span className="hidden lg:inline-flex">{mark}</span>
      <span className="truncate">{label}</span>
      <span className={cn("ms-auto text-xs tabular-nums", active ? "text-white/80" : "text-muted")}>{count}</span>
    </Link>
  );
}

function Pill({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} scroll={false} className={cn("shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors", active ? "bg-ink text-white" : "bg-subtle text-muted hover:text-ink")}>
      {children}
    </Link>
  );
}
