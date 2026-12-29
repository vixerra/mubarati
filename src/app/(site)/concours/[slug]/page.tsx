import { ArrowLeft, CalendarDays, ChevronLeft, ExternalLink, FileText, GraduationCap, ListChecks, UserRound, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { DocChecklist, EligibilityCheck, FollowButton, WhatsAppShare } from "~/components/concours-client";
import { breadcrumb, JsonLd } from "~/components/json-ld";
import { MinistryMark } from "~/components/ministry-mark";
import { PassCard } from "~/components/pass-card";
import { TrackIcon } from "~/lib/icons";
import { fieldLabel, fmtDate, levelLabel, lines, shareText, splitKeys, splitTitle } from "~/lib/concours";
import { abs, clip, SITE_URL } from "~/lib/site";
import { activePasses, activeSubscription } from "~/server/access";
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
  const [passPlan, mine, fullSub] = await Promise.all([
    c.status === "past" ? null : db.plan.findFirst({ where: { active: true, concoursId: c.id }, orderBy: { order: "asc" }, include: { concours: { select: { title: true, slug: true, examDate: true } } } }),
    activePasses(uid),
    activeSubscription(uid),
  ]);
  const ownedPass = mine.find((p) => p.concours.slug === c.slug)?.endsAt ?? null;
  const initial = me ? { level: me.eligLevel ?? "", field: me.eligField ?? "", birthYear: me.birthYear } : null;

  const tests = lines(c.tests);
  const docs = lines(c.documents);
  const levels = splitKeys(c.levels);
  const title = splitTitle(c.title);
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
        <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
          <nav className="flex items-center gap-1 text-sm text-muted">
            <Link href="/concours" className="hover:text-ink">المباريات</Link>
            <ChevronLeft className="size-4" />
            <Link href={`/ministries/${c.ministry.slug}`} className="hover:text-ink">{c.ministry.shortName || c.ministry.name}</Link>
          </nav>
          <div className="mt-4 flex items-start gap-4">
            <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="lg" />
            <div className="min-w-0">
              <p className="text-sm text-muted">{c.organizer || c.ministry.name}</p>
              <h1 className="mt-1 text-2xl leading-tight font-bold tracking-tight sm:text-3xl">مباراة {title.name}</h1>
              <div className="mt-3 flex flex-wrap gap-2"><StatusLine c={c} />{title.scale && <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-muted ring-1 ring-line">{title.scale}</span>}</div>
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

      <div className="mx-auto max-w-3xl space-y-10 px-4 py-8 sm:py-10">
        {/* 1. Can I apply? */}
        <Step n={1} title="هل يمكنني الترشح؟" icon={<GraduationCap className="size-5" />}>
          <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
            {(c.diplomas || levels.length > 0) && <Cond label="الشهادة" value={c.diplomas || levels.map(levelLabel).join(" أو ")} />}
            {fields.length > 0 && <Cond label="مجالات التكوين" value={fields.map(fieldLabel).join("، ")} />}
            <Cond label="السن" value={c.maxAge ? `من 18 إلى ${c.maxAge} سنة` : "حسب الإعلان الرسمي"} />
          </dl>
          {c.status !== "past" && <div className="mt-4"><EligibilityCheck concours={c} initial={initial} signedIn={!!uid} /></div>}
        </Step>

        {/* 2. The exam */}
        {tests.length > 0 && (
          <Step n={2} title="كيف يجري الامتحان؟" icon={<ListChecks className="size-5" />}>
            <ol className="space-y-2">
              {tests.map((t, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-[15px]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">{i + 1}</span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ol>
          </Step>
        )}

        {/* 3. Application file */}
        <Step n={tests.length ? 3 : 2} title="ملف الترشيح" icon={<FileText className="size-5" />} text={docs.length ? "الوثائق المطلوبة في الإعلان. علّم ما جهزته." : "الوثائق المعتادة. تحقق من القائمة الدقيقة في الإعلان."}>
          <DocChecklist slug={c.slug} items={docs.length ? docs : DEFAULT_DOCS} />
        </Step>

        {/* 4. Prepare */}
        {c.specialties.length > 0 && (
          <Step n={tests.length ? 4 : 3} title="حضّر للمباراة" icon={<ArrowLeft className="size-5" />} text="امتحانات على نمط المباراة بتصحيح فوري، ودروس ملخصة." id="prepare">
            {passPlan && !fullSub && <div id="pass" className="mb-4 scroll-mt-24"><PassCard plan={passPlan} signedIn={!!uid} owned={ownedPass} /></div>}
            <div className="grid gap-3 sm:grid-cols-2">
              {c.specialties.map((s) => (
                <Link key={s.id} href={`/tracks/${s.slug}`} className="lift group flex items-center gap-3 rounded-2xl border border-line bg-white p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><TrackIcon name={s.icon} className="size-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block leading-snug font-semibold">{s.name}</span>
                    <span className="text-sm text-muted">{s.grade.shortName}</span>
                  </span>
                  <ArrowLeft className="size-4 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-brand-600" />
                </Link>
              ))}
            </div>
          </Step>
        )}

        {c.notes && (
          <section className="rounded-2xl bg-subtle p-4 text-sm leading-relaxed text-muted">
            {lines(c.notes).map((x, i) => <p key={i}>{x}</p>)}
          </section>
        )}

        <p className="text-xs leading-relaxed text-muted">
          آخر تحديث لهذه الصفحة: {fmtDate(c.updatedAt)}. ملخص لقرار فتح المباراة، وليس وثيقة رسمية: ارجع إلى الإعلان على emploi-public.ma قبل الترشيح.
        </p>
      </div>
    </>
  );
}

function Step({ n, title, icon, text, id, children }: { n: number; title: string; icon: ReactNode; text?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{n}</span>
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-lg font-bold sm:text-xl">{title}<span className="text-brand-600 [&>svg]:size-4">{icon}</span></h2>
          {text && <p className="text-sm text-muted">{text}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

function Cond({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 p-4 sm:grid-cols-[140px_1fr] sm:gap-4">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="leading-relaxed">{value}</dd>
    </div>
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
