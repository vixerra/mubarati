import { BookOpen, Clock3, Lightbulb, Lock, Network, Search, X } from "lucide-react";
import Link from "next/link";

import { lessonStats } from "~/components/lesson-body";
import { MinistryMark } from "~/components/ministry-mark";
import { Pager, paginate } from "~/components/pager";
import { Badge } from "~/components/ui";
import { cn } from "~/lib/utils";
import { activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

export const metadata = { title: "دروس وملخصات للتحضير لمباريات الوظيفة العمومية", description: "ملخصات مركزة بخطاطات لكل تخصص: الثقافة العامة، التنظيم الإداري، المحاسبة، المعلوميات، القانون، علوم التربية والديداكتيك…", alternates: { canonical: "/lessons" } };

const PER_PAGE = 12;

export default async function LessonsPage({ searchParams }: { searchParams: Promise<{ m?: string; q?: string; t?: string; page?: string }> }) {
  const { m, q, t, page: rawPage } = await searchParams;
  const session = await auth();
  const uid = session?.user?.id;
  const [sub, admin, ministries, rows] = await Promise.all([
    activeSubscription(uid),
    isAdmin(uid),
    db.ministry.findMany({ where: { published: true, filieres: { some: { published: true } } }, orderBy: { order: "asc" }, select: { slug: true, name: true, shortName: true, icon: true, logo: true } }),
    db.lesson.findMany({
      where: {
        published: true,
        category: { published: true, ministry: { published: true, ...(m ? { slug: m } : {}) } },
        ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" } }, { content: { contains: q, mode: "insensitive" } }] } : {}),
      },
      orderBy: [{ category: { ministry: { order: "asc" } } }, { order: "asc" }],
      select: { id: true, title: true, content: true, isFree: true, lang: true, category: { select: { name: true, ministry: { select: { slug: true, name: true, shortName: true, icon: true, logo: true } } } } },
    }),
  ]);
  const full = !!sub || admin;

  // The same lesson is attached to several specialties: list it once, with how many it serves
  const unique = new Map<string, { l: (typeof rows)[number]; specialties: string[] }>();
  for (const r of rows) {
    const key = `${r.category.ministry.slug}|${r.title}`;
    const e = unique.get(key);
    if (e) e.specialties.push(r.category.name);
    else unique.set(key, { l: r, specialties: [r.category.name] });
  }
  let list = [...unique.values()].map((x) => ({ ...x, st: lessonStats(x.l.content) }));
  const withDiagrams = list.filter((x) => x.st.diagrams > 0).length;
  if (t === "dia") list = list.filter((x) => x.st.diagrams > 0);
  const { page, pages, items, from, to } = paginate(list, rawPage, PER_PAGE);

  const href = (p: { m?: string; q?: string; t?: string; page?: number }) => {
    const s = new URLSearchParams();
    const v = { m, q, t, ...p };
    if (v.m) s.set("m", v.m);
    if (v.q) s.set("q", v.q);
    if (v.t) s.set("t", v.t);
    if (v.page && v.page > 1) s.set("page", String(v.page));
    const qs = s.toString();
    return qs ? `/lessons?${qs}` : "/lessons";
  };

  return (
    <>
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600"><BookOpen className="size-4" />الدروس</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-4xl">دروس مختصرة لما يُطرح في المباراة</h1>
          <p className="mt-2 max-w-2xl text-muted">كل درس يلخص محورا في صفحة: التعاريف والأرقام والمخططات، مع نقاط مهمة للامتحان.</p>

          <form className="mt-5 flex max-w-xl gap-2" action="/lessons">
            {m && <input type="hidden" name="m" value={m} />}
            {t && <input type="hidden" name="t" value={t} />}
            <label className="relative flex-1">
              <span className="sr-only">ابحث في الدروس</span>
              <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input name="q" defaultValue={q} placeholder="الدستور، TVA، SQL..." className="h-11 w-full rounded-xl border border-line bg-white ps-9 pe-3 text-base shadow-sm outline-none focus:border-brand-500" />
            </label>
            <button className="h-11 rounded-xl bg-brand-600 px-5 font-medium text-white hover:bg-brand-700">بحث</button>
          </form>

          {/* Filters: swipe on phones */}
          <div className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1">
            <Chip href={href({ m: undefined, page: 1 })} active={!m}>كل الوزارات</Chip>
            {ministries.map((x) => (
              <Chip key={x.slug} href={href({ m: x.slug, page: 1 })} active={m === x.slug}>{x.shortName || x.name}</Chip>
            ))}
          </div>
          <div className="mt-2 flex gap-2">
            <Chip href={href({ t: t === "dia" ? undefined : "dia", page: 1 })} active={t === "dia"} tone="sun">
              <Network className="size-3.5" />مع مخططات{t !== "dia" && ` · ${withDiagrams}`}
            </Chip>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-4 flex flex-wrap items-center gap-2 text-sm text-muted">
          <span>{list.length} درسا</span>
          {q && (
            <Link href={href({ q: undefined, page: 1 })} className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-1 text-ink hover:bg-line">«{q}»<X className="size-3.5" /></Link>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ l, specialties, st }) => {
            const open = l.isFree || full;
            const mi = l.category.ministry;
            return (
              <Link key={l.id} href={`/lesson/${l.id}`} className="group">
                <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] transition-all active:scale-[.99] group-hover:-translate-y-0.5 group-hover:border-brand-200 group-hover:shadow-[var(--shadow-pop)] sm:p-5">
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <MinistryMark logo={mi.logo} icon={mi.icon} name={mi.name} size="sm" tone="soft" className="!size-6" />
                    <span className="truncate">{mi.shortName || mi.name}</span>
                    <span className="ms-auto shrink-0">{open ? (l.isFree && !full ? <Badge tone="ok">مجاني</Badge> : null) : <Lock className="size-4" />}</span>
                  </div>
                  <h2 className="mt-3 font-semibold leading-snug" dir="auto">{l.title}</h2>
                  <p className="mt-1 line-clamp-1 text-xs text-muted">{specialties.length > 1 ? `مشترك بين ${specialties.length} تخصصات` : specialties[0]}</p>
                  <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-4 text-[13px] text-muted">
                    <span className="inline-flex items-center gap-1"><Clock3 className="size-3.5" />{st.minutes} د</span>
                    <span>{st.points} نقطة</span>
                    {st.diagrams > 0 && <span className="inline-flex items-center gap-1 text-brand-600"><Network className="size-3.5" />{st.diagrams} مخطط</span>}
                    {st.tips > 0 && <span className="inline-flex items-center gap-1 text-warn"><Lightbulb className="size-3.5" />{st.tips}</span>}
                    <span>{l.lang === "ar" ? "ع" : l.lang.toUpperCase()}</span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
        {list.length === 0 && <p className="py-16 text-center text-muted">لا توجد دروس مطابقة.</p>}

        <Pager page={page} pages={pages} href={(p) => href({ page: p })} total={list.length} from={from} to={to} noun="درسا" />
      </div>
    </>
  );
}

function Chip({ href, active, tone = "brand", children }: { href: string; active: boolean; tone?: "brand" | "sun"; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors",
        active ? (tone === "sun" ? "bg-sun text-white" : "bg-brand-600 text-white") : "bg-white text-muted ring-1 ring-line hover:text-ink",
      )}
    >
      {children}
    </Link>
  );
}
