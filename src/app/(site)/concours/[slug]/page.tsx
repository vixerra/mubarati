import { ArrowLeft, ArrowRight, ChevronDown, ExternalLink, FileText, GraduationCap, ListChecks } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { DocChecklist, EligibilityCheck, FollowButton, WhatsAppShare } from "~/components/concours-client";
import { breadcrumb, JsonLd } from "~/components/json-ld";
import { MinistryMark } from "~/components/ministry-mark";
import { PassCard } from "~/components/pass-card";
import { TrackIcon } from "~/lib/icons";
import { daysLeft, fieldLabel, fmtDate, levelLabel, lines, shareText, splitKeys, splitTitle } from "~/lib/concours";
import { cn } from "~/lib/utils";
import { abs, clip, SITE_URL } from "~/lib/site";
import { activePasses, activeSubscription } from "~/server/access";
import { auth } from "~/server/auth";
import { getConcoursBySlug } from "~/server/concours";
import { db } from "~/server/db";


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
  const unit = (d: number) => (d === 1 ? "يوم" : d <= 10 ? "أيام" : "يوما");
  const dl = c.deadline ? daysLeft(c.deadline) : null;
  const ex = c.examDate ? daysLeft(c.examDate) : null;
  // One banner that says where things stand, in plain words
  const state =
    c.status === "open"
      ? { n: dl, tone: dl !== null && dl <= 7 ? "warn" : "ok", title: dl === 0 ? "آخر يوم للترشيح" : "الترشيح مفتوح", text: c.deadline ? `آخر أجل: ${fmtDate(c.deadline)}` : "آخر أجل: انظر الإعلان" }
      : c.status === "upcoming"
        ? { n: ex, tone: "brand", title: "انتهى الترشيح", text: c.examDate ? `الامتحان الكتابي: ${fmtDate(c.examDate)}` : "تاريخ الامتحان لم يحدد بعد" }
        : { n: null, tone: "muted", title: "مباراة منتهية", text: c.examDate ? `أجري الامتحان في ${fmtDate(c.examDate)}` : "" };
  const toneCls = { ok: "bg-ok-soft text-ok", warn: "bg-warn-soft text-warn", brand: "bg-brand-50 text-brand-700", muted: "bg-subtle text-muted" }[state.tone]!;
  const badgeCls = { ok: "bg-ok", warn: "bg-warn", brand: "bg-brand-600", muted: "bg-muted" }[state.tone]!;
  const firstTrack = c.specialties[0]?.slug;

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
      <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:py-10">
        <Link href="/concours" className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-line bg-white px-3 text-sm font-semibold hover:bg-subtle"><ArrowRight className="size-4" />كل المباريات</Link>

        {/* Who, what */}
        <div>
          <Link href={`/ministries/${c.ministry.slug}`} className="flex items-center gap-3">
            <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="lg" />
            <span className="min-w-0">
              <span className="block text-lg leading-snug font-bold sm:text-xl">{c.ministry.name}</span>
              {c.organizer && c.organizer !== c.ministry.name && <span className="block text-sm text-muted">{c.organizer}</span>}
            </span>
          </Link>
          <h1 className="mt-4 text-2xl leading-snug font-bold tracking-tight sm:text-3xl">مباراة {title.name}{title.scale && <span className="font-medium text-muted"> · {title.scale}</span>}</h1>
        </div>

        {/* Where things stand */}
        <div className={cn("flex items-center gap-4 rounded-3xl p-4", toneCls)}>
          {state.n !== null && state.n >= 0 && (
            <span className={cn("grid size-14 shrink-0 place-content-center rounded-2xl text-center text-white", badgeCls)}>
              <span className="text-xl leading-none font-bold tabular-nums">{state.n}</span>
              <span className="text-[11px]">{unit(state.n)}</span>
            </span>
          )}
          <div className="min-w-0">
            <p className="text-lg font-bold">{state.title}</p>
            {state.text && <p className="text-[15px]">{state.text}</p>}
          </div>
        </div>

        <dl className="grid grid-cols-3 gap-2">
          <Fact label="الامتحان" value={c.examDate ? fmtDate(c.examDate) : "لم يحدد"} />
          <Fact label="المناصب" value={c.posts ? String(c.posts) : "انظر الإعلان"} />
          <Fact label="السن الأقصى" value={c.maxAge ? `${c.maxAge} سنة` : "انظر الإعلان"} />
        </dl>

        {/* Can I apply? */}
        <section className="rounded-3xl border border-line bg-white p-4 sm:p-5">
          <h2 className="mb-2 flex items-center gap-2 text-lg font-bold"><GraduationCap className="size-5 text-brand-600" />هل يمكنني الترشح؟</h2>
          <dl className="divide-y divide-line">
            {(c.diplomas || levels.length > 0) && <Cond label="الشهادة" value={c.diplomas || levels.map(levelLabel).join(" أو ")} />}
            {fields.length > 0 && <Cond label="مجالات التكوين" value={fields.map(fieldLabel).join("، ")} />}
            <Cond label="السن" value={c.maxAge ? `من 18 إلى ${c.maxAge} سنة` : "حسب الإعلان الرسمي"} />
          </dl>
          {c.status !== "past" && <div className="mt-3"><EligibilityCheck concours={c} initial={initial} signedIn={!!uid} /></div>}
        </section>

        {/* The two things to do */}
        <div className="grid gap-2 sm:grid-cols-2">
          {c.applyUrl && c.status === "open" && (
            <a href={c.applyUrl} target="_blank" rel="noopener noreferrer" className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-ink text-base font-semibold text-white hover:bg-ink/90">
              ترشح على الموقع الرسمي <ExternalLink className="size-4" />
            </a>
          )}
          {c.status !== "past" && c.specialties.length > 0 && (
            <Link href={firstTrack && c.specialties.length === 1 ? `/tracks/${firstTrack}` : "#prepare"} className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-brand-600 text-base font-semibold text-white hover:bg-brand-700">
              ابدأ التحضير لهذه المباراة <ArrowLeft className="size-4" />
            </Link>
          )}
        </div>

        {passPlan && !fullSub && <div id="pass" className="scroll-mt-24"><PassCard plan={passPlan} signedIn={!!uid} owned={ownedPass} /></div>}

        <div className="flex flex-wrap gap-2">
          {c.status !== "past" && <FollowButton id={c.id} following={!!me?.followedConcours.length} signedIn={!!uid} />}
          <WhatsAppShare text={shareText(c, SITE_URL)} />
          {c.sourceUrl && (
            <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl border border-line bg-white px-4 text-[15px] font-medium hover:bg-subtle">
              الإعلان الرسمي <ExternalLink className="size-4" />
            </a>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-4 px-4 pb-10">
        {tests.length > 0 && (
          <Fold title="كيف يجري الامتحان؟" icon={<ListChecks className="size-5" />}>
            <ol className="space-y-2">
              {tests.map((t, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-[15px]">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-600">{i + 1}</span>
                  <span className="leading-relaxed">{t}</span>
                </li>
              ))}
            </ol>
          </Fold>
        )}

        <Fold title="ملف الترشيح: الوثائق المطلوبة" icon={<FileText className="size-5" />}>
          <p className="mb-3 text-sm text-muted">{docs.length ? "الوثائق المطلوبة في الإعلان. علّم ما جهزته." : "الوثائق المعتادة. تحقق من القائمة الدقيقة في الإعلان."}</p>
          <DocChecklist slug={c.slug} items={docs.length ? docs : DEFAULT_DOCS} />
        </Fold>

        {/* 4. Prepare */}
        {c.specialties.length > 0 && (
          <Step title="حضّر للمباراة: اختر تخصصك" text="امتحانات على نمط المباراة بتصحيح فوري، ودروس ملخصة." id="prepare">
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

function Step({ title, text, id, children }: { title: string; text?: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 pt-4">
      <h2 className="text-lg font-bold sm:text-xl">{title}</h2>
      {text && <p className="mb-3 text-sm text-muted">{text}</p>}
      {children}
    </section>
  );
}

function Fold({ title, icon, children }: { title: string; icon: ReactNode; children: ReactNode }) {
  return (
    <details className="group rounded-3xl border border-line bg-white">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
        <span className="text-brand-600">{icon}</span>
        <span className="flex-1 font-semibold">{title}</span>
        <ChevronDown className="size-5 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-line p-4">{children}</div>
    </details>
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

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-3 text-center">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-0.5 font-semibold">{value}</dd>
    </div>
  );
}
