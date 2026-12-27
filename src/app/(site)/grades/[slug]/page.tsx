import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { MinistryMark } from "~/components/ministry-mark";
import { abs, clip, SITE_URL } from "~/lib/site";
import { ArrowRight, BadgeCheck, GraduationCap, Info, Layers } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Pager, paginate } from "~/components/pager";
import { SpecialtyCard, specialtyInclude, toCard } from "~/components/specialty-card";
import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { db } from "~/server/db";

const PER_PAGE = 9;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = await db.grade.findUnique({ where: { slug }, select: { name: true, scale: true, diploma: true, description: true, published: true, _count: { select: { specialties: { where: { published: true } } } } } });
  if (!g?.published) return {};
  const title = `مباريات ${g.name} (${g.scale}): امتحانات ودروس حسب الوزارة`;
  const description = clip(`كل مباريات ${g.name} في وزارات المغرب: ${g._count.specialties} تخصصا، امتحانات QCM مصححة، ودروس. الشهادة: ${g.diploma}. ${g.description}`);
  return { title, description, alternates: { canonical: `/grades/${slug}` }, openGraph: { title, description, url: `/grades/${slug}` } };
}

export default async function GradePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ m?: string; page?: string }> }) {
  const { slug } = await params;
  const { m, page: rawPage } = await searchParams;
  const [grade, all] = await Promise.all([
    db.grade.findUnique({
      where: { slug },
      include: {
        specialties: {
          where: { published: true, ministry: { published: true } },
          orderBy: [{ ministry: { order: "asc" } }, { order: "asc" }],
          include: { ministry: true, ...specialtyInclude },
        },
      },
    }),
    db.grade.findMany({ where: { published: true, specialties: { some: { published: true } } }, orderBy: { order: "asc" }, select: { slug: true, shortName: true } }),
  ]);
  if (!grade?.published) notFound();

  const byMinistry = new Map<string, { name: string; slug: string; icon: string; logo: string; items: typeof grade.specialties }>();
  for (const s of grade.specialties) {
    const e = byMinistry.get(s.ministryId) ?? { name: s.ministry.name, slug: s.ministry.slug, icon: s.ministry.icon, logo: s.ministry.logo, items: [] };
    e.items.push(s);
    byMinistry.set(s.ministryId, e);
  }
  const exams = grade.specialties.reduce((a, s) => a + s.exams.length, 0);
  const ministries = [...byMinistry.values()];
  const shown = m ? grade.specialties.filter((s) => s.ministry.slug === m) : grade.specialties;
  const { page, pages, items, from, to } = paginate(shown, rawPage, PER_PAGE);
  const href = (o: { m?: string; page?: number }) => {
    const q = new URLSearchParams();
    const v = { m, ...o };
    if (v.m) q.set("m", v.m);
    if (v.page && v.page > 1) q.set("page", String(v.page));
    const qs = q.toString();
    return `/grades/${slug}${qs ? `?${qs}` : ""}`;
  };

  return (
    <>
      <JsonLd data={breadcrumb([["مباراتي", SITE_URL], ["الوزارات والدرجات", abs("/ministries")], [grade.name, abs(`/grades/${grade.slug}`)]])} />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <Link href="/ministries" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"><ArrowRight className="size-4" />كل الوزارات والدرجات</Link>
          <div className="fade-up mt-6 flex flex-wrap items-center gap-5">
            <span className="grid size-16 place-items-center rounded-2xl bg-brand-600 text-white shadow-sm"><TrackIcon name={grade.icon} className="size-8" /></span>
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{grade.name}</h1>
              <p className="mt-2 max-w-2xl text-muted">{grade.description}</p>
            </div>
          </div>
          <div className="fade-up delay-1 mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { I: BadgeCheck, l: "السلم", v: grade.scale },
              { I: GraduationCap, l: "الشهادة المطلوبة غالبا", v: grade.diploma },
              { I: Layers, l: "المحتوى", v: `${grade.specialties.length} تخصصات · ${exams} امتحانا` },
            ].map(({ I, l, v }) => (
              <div key={l} className="flex min-w-0 items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)]">
                <I className="size-5 shrink-0 text-brand-600" />
                <div className="min-w-0"><p className="text-xs text-muted">{l}</p><p className="truncate font-medium">{v}</p></div>
              </div>
            ))}
          </div>
          <nav className="fade-up delay-2 mt-6 flex gap-2 overflow-x-auto pb-1">
            {all.map((g) => (
              <Link key={g.slug} href={`/grades/${g.slug}`} className={cn("shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors", g.slug === slug ? "bg-brand-600 text-white shadow" : "bg-white text-muted ring-1 ring-line hover:text-ink")}>{g.shortName}</Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12">
        {ministries.length > 1 && (
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
            <Link href={href({ m: undefined, page: 1 })} scroll={false} className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-medium", !m ? "bg-brand-600 text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink")}>
              كل الوزارات · {grade.specialties.length}
            </Link>
            {ministries.map((x) => (
              <Link key={x.slug} href={href({ m: x.slug, page: 1 })} scroll={false} className={cn("inline-flex shrink-0 items-center gap-2 rounded-full py-1.5 ps-1.5 pe-4 text-sm font-medium", m === x.slug ? "bg-brand-600 text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink")}>
                <MinistryMark logo={x.logo} icon={x.icon} name={x.name} size="sm" tone="soft" className="!size-7" />
                {x.name.replace(/^وزارة\s+/, "").split(" ").slice(0, 3).join(" ")} · {x.items.length}
              </Link>
            ))}
          </div>
        )}
        <section>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {items.map((s) => (
              <div key={s.id} className="flex flex-col gap-1.5">
                <Link href={`/ministries/${s.ministry.slug}?g=${slug}`} className="flex items-center gap-1.5 text-xs text-muted hover:text-ink">
                  <MinistryMark logo={s.ministry.logo} icon={s.ministry.icon} name={s.ministry.name} size="sm" tone="soft" className="!size-5" />
                  <span className="truncate">{s.ministry.name}</span>
                </Link>
                <SpecialtyCard s={toCard(s)} />
              </div>
            ))}
          </div>
          <Pager page={page} pages={pages} href={(p) => href({ page: p })} total={shown.length} from={from} to={to} noun="تخصصا" />
        </section>
        <p className="flex items-start gap-2 rounded-2xl bg-sun-soft p-4 text-sm leading-relaxed">
          <Info className="mt-0.5 size-4 shrink-0 text-warn" />
          السلم والشهادة المعروضان هما الأكثر شيوعا. الشروط الدقيقة والتخصصات المقبولة يحددها إعلان كل مباراة على بوابة التشغيل العمومي.
        </p>
      </div>
    </>
  );
}
