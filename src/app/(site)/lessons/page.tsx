import { MinistryMark } from "~/components/ministry-mark";
import { BookOpen, Clock3, Lightbulb, Lock, Search } from "lucide-react";
import Link from "next/link";

import { lessonStats } from "~/components/lesson-body";
import { Badge } from "~/components/ui";
import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

export const metadata = { title: "الدروس" };

export default async function LessonsPage({ searchParams }: { searchParams: Promise<{ m?: string; q?: string }> }) {
  const { m, q } = await searchParams;
  const session = await auth();
  const uid = session?.user?.id;
  const [sub, admin, ministries] = await Promise.all([
    activeSubscription(uid),
    isAdmin(uid),
    db.ministry.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
      include: {
        filieres: {
          where: { published: true },
          orderBy: { order: "asc" },
          include: {
            lessons: {
              where: { published: true, ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { content: { contains: q, mode: "insensitive" } }] } : {}) },
              orderBy: { order: "asc" },
              select: { id: true, title: true, content: true, isFree: true, lang: true },
            },
          },
        },
      },
    }),
  ]);
  const full = !!sub || admin;
  const shown = ministries.filter((x) => !m || x.slug === m);
  const total = shown.reduce((s, x) => s + x.filieres.reduce((a, f) => a + f.lessons.length, 0), 0);

  return (
    <>
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600"><BookOpen className="size-4" />الدروس</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">دروس مختصرة لما يُطرح في المباراة</h1>
          <p className="mt-3 max-w-2xl text-muted">
            كل درس يلخص محورا في صفحة واحدة: التعاريف والأرقام والفصول التي تتكرر في المباريات، مع
            <span className="mx-1 inline-flex items-center gap-1 rounded-md bg-sun-soft px-1.5 font-medium text-ink"><Lightbulb className="size-3.5 text-sun" />نقاط مهمة للامتحان</span>
            تراجعها قبل يوم المباراة.
          </p>

          <form className="mt-6 flex max-w-xl gap-2" action="/lessons">
            {m && <input type="hidden" name="m" value={m} />}
            <label className="relative flex-1">
              <span className="sr-only">ابحث في الدروس</span>
              <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input name="q" defaultValue={q} placeholder="ابحث: الدستور، TVA، SQL..." className="h-11 w-full rounded-xl border border-line bg-white ps-9 pe-3 shadow-sm outline-none focus:border-brand-500" />
            </label>
            <button className="h-11 rounded-xl bg-brand-600 px-5 font-medium text-white hover:bg-brand-700">بحث</button>
          </form>

          <div className="mt-5 flex flex-wrap gap-2">
            <Chip href={q ? `/lessons?q=${encodeURIComponent(q)}` : "/lessons"} active={!m}>كل الوزارات</Chip>
            {ministries.map((x) => (
              <Chip key={x.id} href={`/lessons?m=${x.slug}${q ? `&q=${encodeURIComponent(q)}` : ""}`} active={m === x.slug}>{x.shortName || x.name}</Chip>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10">
        {q && <p className="text-muted">{total} نتيجة لـ «{q}»</p>}
        {shown.map((min) => {
          const fil = min.filieres.filter((f) => f.lessons.length);
          if (!fil.length) return null;
          return (
            <section key={min.id}>
              <h2 className="mb-5 flex items-center gap-3 text-xl font-bold">
                <MinistryMark logo={min.logo} icon={min.icon} name={min.name} size="sm" />
                {min.name}
              </h2>
              <div className="space-y-8">
                {fil.map((f) => (
                  <div key={f.id}>
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h3 className="flex items-center gap-2 font-semibold"><TrackIcon name={f.icon} className="size-4 text-brand-600" />{f.name}</h3>
                      <Link href={`/tracks/${f.slug}`} className="text-sm text-brand-600 hover:underline">امتحانات الشعبة</Link>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {f.lessons.map((l) => {
                        const st = lessonStats(l.content);
                        const open = l.isFree || full;
                        return (
                          <Link key={l.id} href={`/lesson/${l.id}`} className="group">
                            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] transition-all group-hover:-translate-y-0.5 group-hover:border-brand-200 group-hover:shadow-[var(--shadow-pop)]">
                              <div className="flex items-start justify-between gap-3">
                                <p className="font-semibold leading-snug" dir="auto">{l.title}</p>
                                {open ? (l.isFree && !full ? <Badge tone="ok">مجاني</Badge> : null) : <Lock className="size-4 shrink-0 text-muted" />}
                              </div>
                              <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-4 text-sm text-muted">
                                <span className="inline-flex items-center gap-1"><Clock3 className="size-3.5" />{st.minutes} د</span>
                                <span>{st.points} نقطة</span>
                                {st.tips > 0 && <span className="inline-flex items-center gap-1 text-warn"><Lightbulb className="size-3.5" />{st.tips} للامتحان</span>}
                                <span>{l.lang === "fr" ? "بالفرنسية" : "بالعربية"}</span>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
        {total === 0 && <p className="py-16 text-center text-muted">لا توجد دروس مطابقة.</p>}
      </div>
    </>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} className={cn("rounded-full px-4 py-1.5 text-sm font-medium transition-colors", active ? "bg-brand-600 text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink")}>
      {children}
    </Link>
  );
}
