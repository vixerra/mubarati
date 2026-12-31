import { ArrowLeft, ArrowRight, BookOpen, ChevronDown, GraduationCap, Info, ListChecks, Network } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { MinistryMark } from "~/components/ministry-mark";
import { abs, clip, SITE_URL } from "~/lib/site";
import { BenefitsList, PAY_DISCLAIMER, SalaryChip, salaryLabel } from "~/components/pay";
import { specialtyInclude, toCard } from "~/components/specialty-card";
import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { db } from "~/server/db";
import { ConcoursRows } from "~/components/concours-strip";
import { getConcours } from "~/server/concours";
import { PassCard } from "~/components/pass-card";
import { activePasses, activeSubscription } from "~/server/access";
import { auth } from "~/server/auth";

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
  const concours = grade ? [] : (await getConcours()).filter((c) => c.ministry.slug === m.slug && c.status !== "past");

  // One pass per upcoming competition of this grade's specialties (hidden from those who already have access)
  const uid = (await auth())?.user?.id;
  const [sub, mine] = await Promise.all([activeSubscription(uid), activePasses(uid)]);
  const passes = grade && !sub
    ? (await db.plan.findMany({
        where: { active: true, concours: { published: true, examDate: { gt: new Date() }, specialties: { some: { id: { in: specs.map((f) => f.id) } } } } },
        orderBy: [{ concours: { examDate: "asc" } }, { order: "asc" }],
        include: { concours: { select: { title: true, slug: true, examDate: true } } },
      })).filter((p) => !mine.some((x) => x.concours.slug === p.concours?.slug))
    : [];

  const ld = [
    breadcrumb([["مباراتي", SITE_URL], ["تحضيري", abs("/ministries")], [m.name, abs(`/ministries/${m.slug}`)]]),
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
      <section className="zellige-soft border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-8 sm:pt-8">
          <Link href="/ministries" className="inline-flex items-center gap-1.5 rounded-full bg-subtle px-3 py-1 text-[15px] text-muted hover:text-ink"><ArrowRight className="size-4" />تحضيري</Link>
          <div className="fade-up mt-5 flex items-center gap-4">
            <MinistryMark logo={m.logo} icon={m.icon} name={m.name} size="lg" />
            <div className="min-w-0">
              <h1 className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{m.name}</h1>
              {grades.length > 0 && <p className="mt-1 text-muted">{grades.length} درجات · {m.filieres.length} تخصصا</p>}
            </div>
          </div>
          {org && (
            <Link href={`/lesson/${org.id}`} className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-2 font-medium text-brand-700 transition-colors hover:bg-brand-100">
              <Network className="size-4" />الهيكل التنظيمي للوزارة<ArrowLeft className="size-4" />
            </Link>
          )}
        </div>
      </section>

      {/* A body added from a notice, with no specialties yet: its competitions only */}
      {!grade && (
        <div className="mx-auto max-w-3xl px-4 py-8 sm:py-10">
          <h2 className="mb-4 text-xl font-bold">مباريات {m.shortName || m.name}</h2>
          {concours.length ? <ConcoursRows items={concours} /> : <p className="text-muted">لا توجد حاليا مباراة مفتوحة أو قادمة.</p>}
          <p className="mt-6 text-sm text-muted">الامتحانات التجريبية لهذه الإدارة قيد الإعداد. ابدأ بالاختبار العام المشترك في <Link href="/training" className="font-semibold text-brand-600 hover:underline">التدريب</Link>.</p>
        </div>
      )}

      {grade && (
        <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:py-10">
          {/* Step 1: grade */}
          <section>
            <StepTitle n={1}>اختر درجتك</StepTitle>
            <nav className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap" aria-label="الدرجات">
              {grades.map((x) => {
                const active = x.id === grade.id;
                return (
                  <Link
                    key={x.slug}
                    href={`/ministries/${slug}?g=${x.slug}`}
                    aria-current={active ? "page" : undefined}
                    scroll={false}
                    className={cn("flex min-h-14 items-center justify-center gap-2 rounded-2xl px-5 text-[17px] font-medium transition-all active:scale-[0.98]", active ? "bg-brand-600 text-white" : "border border-line bg-white hover:border-brand-200")}
                  >
                    {x.shortName}
                    <span className={cn("grid min-w-6 place-items-center rounded-full px-1.5 text-xs leading-6 tabular-nums", active ? "bg-white/20" : "bg-subtle text-muted")}>{m.filieres.filter((f) => f.gradeId === x.id).length}</span>
                  </Link>
                );
              })}
            </nav>
            <details className="group mt-3 rounded-3xl border border-line bg-white">
              <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
                <span className="grid size-9 place-items-center rounded-xl bg-ok-soft text-ok"><Info className="size-4" /></span>
                <span className="flex-1 font-medium">الأجر وشروط المباراة</span>
                {grade.salaryMin > 0 && <span className="hidden text-sm text-ok sm:inline">{salaryLabel(grade.salaryMin, grade.salaryMax)}</span>}
                <ChevronDown className="size-5 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <div className="grid gap-3 border-t border-line p-5">
                <p className="font-semibold">{grade.name}</p>
                <p className="flex items-center gap-2 text-muted"><GraduationCap className="size-5 shrink-0" />{grade.diploma}</p>
                {grade.scale && <p className="text-muted">{grade.scale}</p>}
                <SalaryChip min={grade.salaryMin} max={grade.salaryMax} />
                {notice && <p className="text-muted">{notice}</p>}
                {m.benefits && <BenefitsList text={m.benefits} title={`المنح والامتيازات في ${m.shortName || m.name}`} />}
                <p className="text-sm text-muted">مبنية على آخر إعلانات المباريات، وقد تتغير. تحقق دائما من الإعلان الرسمي. {grade.salaryMin ? PAY_DISCLAIMER : ""}</p>
              </div>
            </details>
          </section>

          {/* Step 2: specialty */}
          <section>
            <StepTitle n={2}>اختر تخصصك</StepTitle>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {specs.map((f, i) => {
                const c = toCard(f);
                return (
                  <Link key={f.id} href={`/tracks/${f.slug}`} className={cn("lift fade-up group flex items-center gap-4 rounded-3xl border border-line bg-white p-4 sm:p-5", i < 4 && `delay-${i + 1}`)}>
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"><TrackIcon name={f.icon} className="size-7" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg leading-snug font-bold">{f.name}</span>
                      <span className="mt-1 hidden text-[15px] text-muted sm:line-clamp-1">{f.description}</span>
                      <span className="mt-1.5 flex flex-wrap gap-2 text-sm">
                        <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-0.5 text-muted"><ListChecks className="size-3.5" />{c.exams} امتحانات</span>
                        {c.lessons > 0 && <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-0.5 text-muted"><BookOpen className="size-3.5" />{c.lessons} دروس</span>}
                      </span>
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-subtle text-muted transition-colors group-hover:bg-brand-600 group-hover:text-white"><ArrowLeft className="size-5" /></span>
                  </Link>
                );
              })}
            </div>
          </section>

          {passes.length > 0 && (
            <section aria-label="باس المباريات">
              <h2 className="mb-1 text-xl font-bold">تحضر لمباراة واحدة؟</h2>
              <p className="mb-4 text-muted">باس يفتح كل امتحانات ودروس تخصصات المباراة حتى يوم الامتحان.</p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {passes.map((p) => <PassCard key={p.id} plan={p} signedIn={!!uid} showConcours />)}
              </div>
            </section>
          )}

        </div>
      )}
    </>
  );
}

function StepTitle({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <h2 className="mb-4 flex items-center gap-3 text-xl font-bold">
      <span className="grid size-9 place-items-center rounded-full bg-brand-50 text-base text-brand-700 tabular-nums">{n}</span>
      {children}
    </h2>
  );
}
