import { ArrowLeft, CalendarDays, ChevronLeft, ExternalLink, FileText, GraduationCap, ListChecks, UserRound, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { DocChecklist, EligibilityCheck, FollowButton, WhatsAppShare } from "~/components/concours-client";
import { breadcrumb, JsonLd } from "~/components/json-ld";
import { MinistryMark } from "~/components/ministry-mark";
import { TrackIcon } from "~/lib/icons";
import { fieldLabel, fmtDate, levelLabel, lines, shareText, splitKeys } from "~/lib/concours";
import { abs, clip, SITE_URL } from "~/lib/site";
import { auth } from "~/server/auth";
import { getConcoursBySlug } from "~/server/concours";
import { db } from "~/server/db";

import { StatusLine } from "../finder";

/** Usual file when the notice does not list it */
const DEFAULT_DOCS = [
  "الترشيح عبر بوابة التشغيل العمومي emploi-public.ma أو المنصة المحددة في الإعلان",
  "نسخة من البطاقة الوطنية للتعريف",
  "نسخة من الشهادة المطلوبة، مع قرار المعادلة إن كانت أجنبية أو غير مدرجة",
  "سيرة ذاتية",
  "ترخيص من الإدارة لموظفي القطاع العام",
];

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await getConcoursBySlug((await params).slug);
  if (!c) return {};
  const title = `${c.title}${c.examDate ? ` · ${fmtDate(c.examDate)}` : ""}`;
  const description = clip(
    `${c.organizer || c.ministry.name}: ${c.posts ? `${c.posts} منصبا. ` : ""}${c.deadline ? `آخر أجل للترشيح ${fmtDate(c.deadline)}. ` : ""}${c.examDate ? `الامتحان الكتابي ${fmtDate(c.examDate)}. ` : ""}الشروط، الوثائق، واختبار أهلية، ثم التحضير بامتحانات مصححة.`,
  );
  return { title, description, alternates: { canonical: `/concours/${c.slug}` }, openGraph: { title, description, url: `/concours/${c.slug}` } };
}

export default async function ConcoursDetail({ params }: { params: Promise<{ slug: string }> }) {
  const c = await getConcoursBySlug((await params).slug);
  if (!c) notFound();

  const session = await auth();
  const uid = session?.user?.id;
  const me = uid
    ? await db.user.findUnique({ where: { id: uid }, select: { eligLevel: true, eligField: true, birthYear: true, followedConcours: { where: { id: c.id }, select: { id: true } } } })
    : null;
  const initial = me ? { level: me.eligLevel ?? "", field: me.eligField ?? "", birthYear: me.birthYear } : null;

  const tests = lines(c.tests);
  const docs = lines(c.documents);
  const levels = splitKeys(c.levels);
  const fields = splitKeys(c.fields);

  const ld: Record<string, unknown>[] = [
    breadcrumb([["مباراتي", SITE_URL], ["المباريات", abs("/concours")], [c.title, abs(`/concours/${c.slug}`)]]),
  ];
  if (c.status !== "past") {
    ld.push({
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: c.title,
      description: [c.organizer || c.ministry.name, c.diplomas, ...tests].filter(Boolean).join(" · "),
      datePosted: new Date(c.createdAt).toISOString(),
      ...(c.deadline || c.examDate ? { validThrough: new Date((c.deadline ?? c.examDate)!).toISOString() } : {}),
      employmentType: "FULL_TIME",
      hiringOrganization: { "@type": "GovernmentOrganization", name: c.organizer || c.ministry.name },
      jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressCountry: "MA" } },
      ...(c.posts ? { totalJobOpenings: c.posts } : {}),
      directApply: false,
      url: abs(`/concours/${c.slug}`),
    });
  }

  return (
    <>
      <JsonLd data={ld} />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
          <nav className="flex items-center gap-1 text-sm text-muted">
            <Link href="/concours" className="hover:text-ink">المباريات</Link>
            <ChevronLeft className="size-4" />
            <Link href={`/ministries/${c.ministry.slug}`} className="hover:text-ink">{c.ministry.shortName || c.ministry.name}</Link>
          </nav>
          <div className="mt-4 flex items-start gap-4">
            <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="lg" />
            <div className="min-w-0">
              <p className="text-muted">{c.organizer || c.ministry.name}</p>
              <h1 className="mt-1 text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{c.title}</h1>
              <div className="mt-3"><StatusLine c={c} /></div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Fact icon={<Users className="size-4" />} label="المناصب" value={c.posts ? String(c.posts) : "انظر الإعلان"} />
            <Fact icon={<CalendarDays className="size-4" />} label="آخر أجل للترشيح" value={c.deadline ? fmtDate(c.deadline) : "انظر الإعلان"} />
            <Fact icon={<FileText className="size-4" />} label="الامتحان الكتابي" value={c.examDate ? fmtDate(c.examDate) : "لم يحدد بعد"} />
            <Fact icon={<UserRound className="size-4" />} label="السن الأقصى" value={c.maxAge ? `${c.maxAge} سنة` : "انظر الإعلان"} />
          </dl>

          <div className="mt-6 flex flex-wrap gap-2">
            {c.applyUrl && c.status === "open" && (
              <a href={c.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-600 px-5 text-[15px] font-medium text-white hover:bg-brand-700">
                الترشيح على البوابة الرسمية <ExternalLink className="size-4" />
              </a>
            )}
            {c.status !== "past" && <FollowButton id={c.id} following={!!me?.followedConcours.length} signedIn={!!uid} />}
            <WhatsAppShare text={shareText(c, SITE_URL)} />
            {c.sourceUrl && (
              <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl px-4 text-[15px] font-medium text-muted hover:bg-white hover:text-ink">
                الإعلان الرسمي <ExternalLink className="size-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:py-10">
        {c.status !== "past" && <EligibilityCheck concours={c} initial={initial} signedIn={!!uid} />}

        {!!c.specialties.length && (
          <section id="prepare" className="scroll-mt-24">
            <h2 className="text-xl font-bold">حضّر لهذه المباراة</h2>
            <p className="mt-1 text-sm text-muted">اختر تخصصك: امتحانات على نمط المباراة بتصحيح فوري، ودروس ملخصة.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {c.specialties.map((s) => (
                <Link key={s.id} href={`/tracks/${s.slug}`} className="group flex items-center gap-3 rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-[var(--shadow-pop)]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><TrackIcon name={s.icon} className="size-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block leading-snug font-semibold">{s.name}</span>
                    <span className="text-sm text-muted">{s.grade.shortName}</span>
                  </span>
                  <ArrowLeft className="size-4 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-brand-600" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className="flex items-center gap-2 text-xl font-bold"><GraduationCap className="size-5 text-brand-600" />شروط الترشيح</h2>
            <ul className="mt-4 grid gap-3 text-[15px]">
              {(c.diplomas || levels.length) && (
                <li className="rounded-xl border border-line bg-white p-4">
                  <p className="text-sm text-muted">الشهادة</p>
                  <p className="mt-1 leading-relaxed">{c.diplomas || levels.map(levelLabel).join(" أو ")}</p>
                </li>
              )}
              {!!fields.length && (
                <li className="rounded-xl border border-line bg-white p-4">
                  <p className="text-sm text-muted">مجالات التكوين</p>
                  <p className="mt-1">{fields.map(fieldLabel).join("، ")}</p>
                </li>
              )}
              <li className="rounded-xl border border-line bg-white p-4">
                <p className="text-sm text-muted">السن</p>
                <p className="mt-1">{c.maxAge ? `18 سنة على الأقل و${c.maxAge} سنة على الأكثر` : "حسب الإعلان الرسمي"}</p>
              </li>
            </ul>
          </section>

          {!!tests.length && (
            <section>
              <h2 className="flex items-center gap-2 text-xl font-bold"><ListChecks className="size-5 text-brand-600" />الاختبارات</h2>
              <ol className="mt-4 grid gap-3">
                {tests.map((t, i) => (
                  <li key={i} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-[15px]">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">{i + 1}</span>
                    <span className="leading-relaxed">{t}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold"><FileText className="size-5 text-brand-600" />ملف الترشيح</h2>
          <p className="mt-1 text-sm text-muted">{docs.length ? "الوثائق المطلوبة في الإعلان. علّم ما جهزته، ونحفظه لك في هذا المتصفح." : "الوثائق المعتادة في مباريات الوظيفة العمومية. تحقق من القائمة الدقيقة في الإعلان."}</p>
          <div className="mt-4"><DocChecklist slug={c.slug} items={docs.length ? docs : DEFAULT_DOCS} /></div>
        </section>

        {c.notes && (
          <section className="rounded-2xl border border-line bg-subtle p-5 text-[15px] leading-relaxed">
            {lines(c.notes).map((n, i) => <p key={i}>{n}</p>)}
          </section>
        )}

        <p className="text-xs leading-relaxed text-muted">
          آخر تحديث لهذه الصفحة: {fmtDate(c.updatedAt)}. ملخص لقرار فتح المباراة، وليس وثيقة رسمية: ارجع إلى الإعلان على emploi-public.ma قبل الترشيح.
        </p>
      </div>
    </>
  );
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-white p-3 sm:p-4">
      <dt className="flex items-center gap-1.5 text-xs text-muted">{icon}{label}</dt>
      <dd className="mt-1 font-semibold">{value}</dd>
    </div>
  );
}
