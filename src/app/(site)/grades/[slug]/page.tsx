import { MinistryMark } from "~/components/ministry-mark";
import { ArrowRight, BadgeCheck, GraduationCap, Info, Layers } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { SpecialtyCard, specialtyInclude, toCard } from "~/components/specialty-card";
import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { db } from "~/server/db";

export default async function GradePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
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

  return (
    <>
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
          <div className="fade-up delay-1 mt-7 grid gap-3 sm:grid-cols-3">
            {[
              { I: BadgeCheck, l: "السلم", v: grade.scale },
              { I: GraduationCap, l: "الشهادة المطلوبة غالبا", v: grade.diploma },
              { I: Layers, l: "المحتوى", v: `${grade.specialties.length} تخصصات · ${exams} امتحانا` },
            ].map(({ I, l, v }) => (
              <div key={l} className="border border-line bg-white shadow-[var(--shadow-card)] flex items-center gap-3 rounded-2xl p-4">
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
        {[...byMinistry.values()].map((m) => (
          <section key={m.slug}>
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="flex items-center gap-3 text-xl font-bold">
                <MinistryMark logo={m.logo} icon={m.icon} name={m.name} size="sm" tone="soft" />{m.name}
              </h2>
              <Link href={`/ministries/${m.slug}`} className="text-sm text-brand-600 hover:underline">كل مباريات الوزارة</Link>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {m.items.map((s) => <SpecialtyCard key={s.id} s={toCard(s)} />)}
            </div>
          </section>
        ))}
        <p className="flex items-start gap-2 rounded-2xl bg-sun-soft p-4 text-sm leading-relaxed">
          <Info className="mt-0.5 size-4 shrink-0 text-warn" />
          السلم والشهادة المعروضان هما الأكثر شيوعا. الشروط الدقيقة والتخصصات المقبولة يحددها إعلان كل مباراة على بوابة التشغيل العمومي.
        </p>
      </div>
    </>
  );
}
