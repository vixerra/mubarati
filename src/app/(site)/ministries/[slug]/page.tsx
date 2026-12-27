import { ArrowLeft, ArrowRight, BookOpen, GraduationCap, Info, ListChecks, Network } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { MinistryMark } from "~/components/ministry-mark";
import { abs, clip, SITE_URL } from "~/lib/site";
import { BenefitsList, PAY_DISCLAIMER, SalaryChip } from "~/components/pay";
import { specialtyInclude, toCard } from "~/components/specialty-card";
import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { db } from "~/server/db";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = await db.ministry.findUnique({ where: { slug }, select: { name: true, shortName: true, description: true, published: true, filieres: { where: { published: true }, select: { grade: { select: { shortName: true, order: true } } } } } });
  if (!m?.published) return {};
  const grades = [...new Map(m.filieres.map((f) => [f.grade.shortName, f.grade.order])).entries()].sort((a, b) => a[1] - b[1]).map(([n]) => n);
  const title = `مباريات ${m.name}: امتحانات مصححة ودروس`;
  const description = clip(`استعد لمباريات ${m.name}: ${grades.join("، ")}. ${m.filieres.length} تخصصا، امتحانات QCM بتصحيح فوري وشرح، مواضيع حقيقية وملخصات. ${m.description}`);
  return { title, description, alternates: { canonical: `/ministries/${slug}` }, openGraph: { title, description, url: `/ministries/${slug}` } };
}

/** A ministry shows one grade at a time: tabs on top, that grade's specialties below. */
export default async function MinistryPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ g?: string }> }) {
  const { slug } = await params;
  const { g } = await searchParams;
  const m = await db.ministry.findUnique({
    where: { slug },
    include: {
      filieres: {
        where: { published: true, grade: { published: true } },
        orderBy: [{ grade: { order: "asc" } }, { order: "asc" }],
        include: { grade: true, ...specialtyInclude },
      },
    },
  });
  if (!m?.published) notFound();
  // The ministry's organisation-chart lesson (one copy per specialty: any will do)
  const org = await db.lesson.findFirst({ where: { published: true, title: { startsWith: "الهيكل التنظيمي" }, category: { ministryId: m.id } }, select: { id: true } });

  const grades = [...new Map(m.filieres.map((f) => [f.grade.slug, f.grade])).values()];
  const grade = grades.find((x) => x.slug === g) ?? grades[0];
  const specs = grade ? m.filieres.filter((f) => f.gradeId === grade.id) : [];
  const notice = specs.find((f) => f.targets)?.targets;

  const ld = [
    breadcrumb([["مباراتي", SITE_URL], ["الوزارات", abs("/ministries")], [m.name, abs(`/ministries/${m.slug}`)]]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `تخصصات مباريات ${m.name}`,
      itemListElement: m.filieres.map((f, i) => ({ "@type": "ListItem", position: i + 1, name: `${f.grade.shortName} · ${f.name}`, url: abs(`/tracks/${f.slug}`) })),
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-6xl px-4 pt-8 sm:pt-10">
          <Link href="/ministries" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"><ArrowRight className="size-4" />كل الوزارات</Link>
          <div className="mt-5 flex items-center gap-4">
            <MinistryMark logo={m.logo} icon={m.icon} name={m.name} size="lg" />
            <div className="min-w-0">
              <h1 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{m.name}</h1>
              <p className="mt-1 text-sm text-muted">{grades.length} درجات · {m.filieres.length} تخصصا</p>
            </div>
          </div>
          {org && (
            <Link href={`/lesson/${org.id}`} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-medium text-brand-700 ring-1 ring-line transition-colors hover:bg-brand-50">
              <Network className="size-4" />الهيكل التنظيمي للوزارة<ArrowLeft className="size-3.5" />
            </Link>
          )}

          {/* Grade tabs */}
          <nav className="-mb-px mt-7 flex gap-1 overflow-x-auto" aria-label="الدرجات">
            {grades.map((x) => {
              const active = x.id === grade?.id;
              return (
                <Link
                  key={x.slug}
                  href={`/ministries/${slug}?g=${x.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={cn("shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition-colors", active ? "border-brand-600 text-brand-600" : "border-transparent text-muted hover:text-ink")}
                >
                  {x.shortName}
                  <span className={cn("ms-2 inline-grid min-w-5 place-items-center rounded-full px-1.5 py-0.5 text-[11px] leading-none tabular-nums", active ? "bg-brand-600 text-white" : "bg-line text-muted")}>{m.filieres.filter((f) => f.gradeId === x.id).length}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      {grade && (
        <div className="mx-auto max-w-6xl px-4 py-8">
          {/* What this grade is */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-line bg-white p-4 text-sm">
            <p className="font-semibold">{grade.name}</p>
            <p className="flex items-center gap-1.5 text-muted"><GraduationCap className="size-4" />{grade.diploma}</p>
            <p className="text-muted">{grade.scale}</p>
            <SalaryChip min={grade.salaryMin} max={grade.salaryMax} />
            {notice && <p className="basis-full text-muted">{notice}</p>}
          </div>

          <h2 className="mt-8 mb-4 font-semibold">اختر تخصصك</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {specs.map((f) => {
              const c = toCard(f);
              return (
                <Link key={f.id} href={`/tracks/${f.slug}`} className="group">
                  <div className="ring-glow flex h-full items-start gap-3 rounded-2xl border border-line bg-white p-4 transition-all group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-pop)]">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"><TrackIcon name={f.icon} className="size-5" /></span>
                    <div className="min-w-0 flex-1">
                      <h3 className="leading-snug font-bold">{f.name}</h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted">{f.description}</p>
                      <p className="mt-3 flex items-center gap-3 text-xs text-muted">
                        <span className="inline-flex items-center gap-1"><ListChecks className="size-3.5" />{c.exams} امتحانات</span>
                        <span className="inline-flex items-center gap-1"><BookOpen className="size-3.5" />{c.lessons} دروس</span>
                      </p>
                    </div>
                    <ArrowLeft className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-brand-600" />
                  </div>
                </Link>
              );
            })}
          </div>

          {m.benefits && (
            <div className="mt-8 max-w-3xl">
              <BenefitsList text={m.benefits} title={`المنح والامتيازات في ${m.shortName || m.name}`} />
            </div>
          )}

          <p className="mt-8 flex items-start gap-2 text-sm text-muted">
            <Info className="mt-0.5 size-4 shrink-0" />
            مبنية على آخر إعلانات المباريات، وقد تتغير. تحقق دائما من شروط المشاركة في الإعلان الرسمي. {grade.salaryMin ? PAY_DISCLAIMER : ""}
          </p>
        </div>
      )}
    </>
  );
}
