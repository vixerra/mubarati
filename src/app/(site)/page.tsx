import {
  ArrowLeft,
  Award,
  BookOpenCheck,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Flame,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import Link from "next/link";

import type { Metadata } from "next";

import { ConcoursRows } from "~/components/concours-strip";
import { JsonLd } from "~/components/json-ld";
import { MinistryMark } from "~/components/ministry-mark";
import { PathFinder, type PathData } from "~/components/path-finder";
import { PlanCards } from "~/components/plan-cards";
import { cn, fmtNum } from "~/lib/utils";
import { getCatalog } from "~/server/catalog";
import { getConcours } from "~/server/concours";
import { abs, FAQ, SITE_DESCRIPTION, SITE_NAME, SITE_NAME_LATIN, SITE_URL } from "~/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };
// Countdowns of the "upcoming concours" block stay right to the hour
export const revalidate = 3600;

export default async function Home() {
  const [{ ministries, grades, specialties, questions, lessons }, allConcours] = await Promise.all([getCatalog(), getConcours()]);
  const nextConcours = allConcours.filter((c) => c.status !== "past").slice(0, 4);
  const exams = specialties.reduce((s, x) => s + x.exams.length, 0);

  const pathData: PathData = {
    ministries: ministries.map(({ slug, name, shortName, icon, logo }) => ({ slug, name, shortName, icon, logo })),
    grades: grades.map(({ slug, name, shortName, scale }) => ({ slug, name, shortName, scale })),
    specialties: specialties.map((s) => ({
      slug: s.slug, name: s.name, icon: s.icon, ministry: s.ministry.slug, grade: s.grade.slug,
      exams: s.exams.length, questions: s.exams.reduce((a, e) => a + e._count.questions, 0),
    })),
  };
  const usedGrades = grades.filter((g) => specialties.some((s) => s.grade.slug === g.slug));

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "EducationalOrganization",
      "@id": `${SITE_URL}/#org`,
      name: SITE_NAME,
      alternateName: SITE_NAME_LATIN,
      url: SITE_URL,
      logo: abs("/brand/icon-512.png"),
      description: SITE_DESCRIPTION,
      areaServed: { "@type": "Country", name: "Morocco" },
      knowsLanguage: ["ar", "fr"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: SITE_NAME_LATIN,
      url: SITE_URL,
      inLanguage: "ar-MA",
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="zellige-soft pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 pt-14 pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-24 lg:pb-24">
          <div className="fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-600/20 bg-brand-50 px-3.5 py-1.5 text-sm font-bold text-brand-700">
              <span aria-hidden>🏆</span>
              أول منصة مغربية لامتحانات المباريات المصححة فوريا
            </p>
            <h1 className="mt-6 text-4xl leading-[1.25] font-bold tracking-tight sm:text-[3.25rem] sm:leading-[1.2]">
              حضّر مباراتك
              <br />
              <span className="text-brand-600">بثقة، خطوة بخطوة</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              في <bdi className="font-semibold text-ink">مباراتي.com</bdi>: امتحانات على نمط المباريات السابقة لكل وزارة ({fmtNum(ministries.length)} وزارات) وكل درجة، بتصحيح فوري يشرح كل جواب، ودروس مركزة على ما يتكرر يوم الاختبار.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex h-14 items-center gap-2 rounded-2xl bg-brand-600 px-7 font-semibold text-white transition-all hover:bg-brand-700 active:scale-[0.98]">
                ابدأ مجانا <ArrowLeft className="size-4" />
              </Link>
              <a href="#finder" className="inline-flex h-14 items-center rounded-2xl border border-line bg-white px-7 font-semibold transition-all hover:bg-subtle active:scale-[0.98]">
                جد مباراتك
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {["بدون بطاقة بنكية", "امتحان ودرس مجانيان في كل تخصص", "على الهاتف والحاسوب"].map((t) => (
                <li key={t} className="flex items-center gap-1.5"><Check className="size-4 text-ok" />{t}</li>
              ))}
            </ul>
          </div>

          <HeroPreview />
        </div>
      </section>

      {/* ───────── Numbers + ministries strip ───────── */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              [ministries.length, "وزارات"],
              [specialties.length, "تخصصا"],
              [exams, "امتحانا تجريبيا"],
              [questions, "سؤالا مصححا"],
            ].map(([n, l], i) => (
              <div key={String(l)} className={cn("rounded-3xl px-4 py-5 text-center", ["bg-brand-50", "bg-amber-50", "bg-teal-50", "bg-violet-50"][i])}>
                <dt className="text-3xl font-bold tabular-nums">{fmtNum(Number(n))}</dt>
                <dd className="mt-1 text-sm text-muted">{l}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {ministries.map((m) => (
              <Link key={m.id} href={`/ministries/${m.slug}`} title={m.name} className="opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
                <MinistryMark logo={m.logo} icon={m.icon} name={m.name} size="md" tone="soft" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Upcoming concours ───────── */}
      {nextConcours.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-20">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <Eyebrow>لا تفوّت أي مباراة</Eyebrow>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">المباريات المفتوحة والقادمة</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">آخر أجل للترشيح، تاريخ الامتحان، الشروط والوثائق. واختبار أهلية يخبرك في ثوان بالمباريات التي تناسب شهادتك.</p>
              <Link href="/concours" className="mt-6 inline-flex h-13 items-center gap-2 rounded-2xl bg-brand-600 px-6 font-semibold text-white transition-colors hover:bg-brand-700">
                هل أنا مؤهل؟ <ArrowLeft className="size-4" />
              </Link>
            </div>
            <div>
              <ConcoursRows items={nextConcours} />
              <Link href="/concours" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline">كل المباريات <ArrowLeft className="size-4" /></Link>
            </div>
          </div>
        </section>
      )}

      {/* ───────── Finder ───────── */}
      <section id="finder" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 sm:pt-24">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-24">
            <Eyebrow>ابدأ من هنا</Eyebrow>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">جد مباراتك في 3 نقرات</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">اختر الوزارة، ثم الدرجة، ثم تخصصك. ستجد امتحانات وأسئلة على نمط الاختبار الكتابي، ودروسا مختصرة لما يجب حفظه.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {usedGrades.map((g) => (
                <Link key={g.id} href={`/grades/${g.slug}`} className="rounded-full border border-line bg-white px-3 py-1.5 text-sm transition-colors hover:border-brand-300 hover:text-brand-700">
                  {g.shortName}
                </Link>
              ))}
            </div>
          </div>
          <PathFinder data={pathData} />
        </div>
      </section>

      {/* ───────── Features ───────── */}
      <section className="mx-auto max-w-6xl px-4 pt-20 sm:pt-28">
        <SectionTitle eyebrow="لماذا مباراتي" title="كل ما تحتاجه للنجاح، في مكان واحد" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Feature className="md:col-span-2" tint="bg-ok-soft text-ok" icon={CheckCircle2} title="تصحيح فوري يشرح" text="بعد كل سؤال تعرف الجواب الصحيح وسببه، فتفهم ولا تحفظ فقط.">
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border border-bad/40 bg-bad-soft px-4 py-3 text-sm"><XCircle className="size-4 text-bad" />30 يوما</div>
              <div className="flex items-center gap-3 rounded-xl border border-ok bg-ok-soft px-4 py-3 text-sm"><CheckCircle2 className="size-4 text-ok" />60 يوما</div>
              <p className="rounded-xl bg-subtle px-4 py-3 text-sm sm:col-span-2"><b className="text-ok">التصحيح:</b> أجل الطعن بالإلغاء ستون يوما من تاريخ النشر أو التبليغ.</p>
            </div>
          </Feature>
          <Feature tint="bg-amber-50 text-amber-600" icon={CalendarClock} title="مباراتي القادمة" text="حدد تاريخ مباراتك واتبع خطة يومية مع عد تنازلي.">
            <div className="mt-6 flex items-baseline justify-center gap-2 rounded-xl bg-brand-50 py-5 text-brand-700">
              <span className="text-4xl font-bold tabular-nums">42</span><span className="text-sm font-medium">يوما متبقيا</span>
            </div>
          </Feature>
          <Feature tint="bg-rose-50 text-rose-600" icon={RotateCcw} title="أخطائي" text="كل سؤال أخطأت فيه يعود إليك في الوقت المناسب حتى تتقنه.">
            <div className="mt-6 space-y-2 text-sm">
              {[["غدا", 3], ["بعد 3 أيام", 5], ["بعد أسبوع", 8]].map(([d, n]) => (
                <div key={String(d)} className="flex items-center justify-between rounded-lg bg-subtle px-3 py-2"><span className="text-muted">{d}</span><b className="tabular-nums">{n} أسئلة</b></div>
              ))}
            </div>
          </Feature>
          <Feature tint="bg-teal-50 text-teal-600" icon={BookOpenCheck} title="دروس بخطاطات" text={`${fmtNum(lessons)} درسا مختصرا: الهياكل التنظيمية، المراحل، والنقاط التي تتكرر.`}>
            <div className="mt-6 flex flex-col items-center gap-2 text-xs">
              <span className="rounded-lg bg-brand-600 px-3 py-1.5 font-semibold text-white">الوزير</span>
              <span className="h-3 w-px bg-line" />
              <div className="flex gap-2">{["الكتابة العامة", "المفتشية", "المديريات"].map((t) => <span key={t} className="rounded-lg border border-line bg-white px-2.5 py-1.5">{t}</span>)}</div>
            </div>
          </Feature>
          <Feature tint="bg-violet-50 text-violet-600" icon={Trophy} title="ترتيبك وشاراتك" text="سؤال كل يوم، سلسلة أيام، شارات، وترتيبك بين المترشحين.">
            <div className="mt-6 flex items-center justify-around">
              <span className="flex flex-col items-center gap-1 text-xs text-muted"><span className="grid size-11 place-items-center rounded-full bg-sun-soft text-sun"><Flame className="size-5" /></span>7 أيام</span>
              <span className="flex flex-col items-center gap-1 text-xs text-muted"><span className="grid size-11 place-items-center rounded-full bg-brand-50 text-brand-600"><Award className="size-5" /></span>16/20</span>
              <span className="flex flex-col items-center gap-1 text-xs text-muted"><span className="grid size-11 place-items-center rounded-full bg-ok-soft text-ok"><Trophy className="size-5" /></span>أفضل من 78٪</span>
            </div>
          </Feature>
        </div>
      </section>

      {/* ───────── How it works ───────── */}
      <section className="mx-auto max-w-6xl px-4 pt-20 sm:pt-28">
        <SectionTitle eyebrow="كيف تعمل" title="من التسجيل إلى يوم المباراة" />
        <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {[
            ["اختر تخصصك", "الوزارة والدرجة والتخصص الذي تترشح له."],
            ["تدرّب كل يوم", "امتحانات بالتوقيت، تصحيح فوري، ومراجعة أخطائك."],
            ["ادخل المباراة جاهزا", "تعرف المحاور وتتقن نمط الأسئلة ونقطتك تتحسن."],
          ].map(([t, d], i) => (
            <li key={t} className="relative text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-600 text-xl font-bold text-white tabular-nums">{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold">{t}</h3>
              <p className="mx-auto mt-1 max-w-xs text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── Ministries ───────── */}
      <section id="ministries" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 sm:pt-28">
        <SectionTitle eyebrow="الوزارات" title="مبارياتك حسب الوزارة" text="كل وزارة بدرجاتها وتخصصاتها، مبنية على آخر إعلانات المباريات." />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ministries.map((m) => {
            const n = specialties.filter((s) => s.ministry.slug === m.slug).length;
            return (
              <Link key={m.id} href={`/ministries/${m.slug}`} className="lift group flex items-center gap-4 rounded-3xl border border-line bg-white p-4">
                <MinistryMark logo={m.logo} icon={m.icon} name={m.name} size="md" />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold">{m.shortName || m.name}</h3>
                  <p className="text-sm text-muted">{n} تخصصات</p>
                </div>
                <ArrowLeft className="size-4 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-brand-600" />
              </Link>
            );
          })}
          <Link href="/ministries" className="group flex items-center justify-center gap-2 rounded-3xl border border-dashed border-brand-300 bg-brand-50/50 p-4 font-semibold text-brand-700 transition-colors hover:bg-brand-50">
            كل الوزارات والدرجات <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>
      </section>

      {/* ───────── Pricing ───────── */}
      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20 sm:pt-28">
        <SectionTitle eyebrow="الأسعار" title="ابدأ مجانا، واشترك عندما تكون جاهزا" text="اشتراك واحد يفتح كل الوزارات والدرجات والتخصصات." />
        <PlanCards />
        <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted"><ShieldCheck className="size-4 text-ok" />أداء بتحويل بنكي، وتفعيل بعد التحقق من الوصل.</p>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="mx-auto max-w-3xl px-4 pt-20 sm:pt-28">
        <SectionTitle eyebrow="أسئلة شائعة" title="قبل أن تبدأ" />
        <div className="divide-y divide-line rounded-3xl border border-line bg-white">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {q}
                <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ───────── Final CTA ───────── */}
      <section className="mx-auto max-w-6xl px-4 pt-20 sm:pt-28">
        <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-16 text-center text-white sm:px-12">
          <div className="zellige pointer-events-none absolute inset-0 opacity-40" />
          <Sparkles className="relative mx-auto size-8 text-brand-300" />
          <h2 className="relative mx-auto mt-4 max-w-2xl text-3xl leading-snug font-bold sm:text-4xl">كل امتحان تجريبي اليوم، نقطة إضافية يوم المباراة</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/75">أنشئ حسابك في أقل من دقيقة وابدأ أول امتحان مجاني في تخصصك.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="inline-flex h-14 items-center gap-2 rounded-2xl bg-white px-7 font-semibold text-brand-900 transition-colors hover:bg-brand-50">أنشئ حسابي المجاني <ArrowLeft className="size-4" /></Link>
            <Link href="/ministries" className="inline-flex h-14 items-center rounded-2xl px-7 font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10">تصفح الوزارات</Link>
          </div>
        </div>
      </section>
    </>
  );
}

/** Static product preview: a corrected question, with score and countdown chips. */
function HeroPreview() {
  return (
    <div className="fade-up delay-1 relative mx-auto w-full max-w-md pt-4 lg:max-w-none" aria-hidden>
      <div className="rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-pop)] sm:p-6">
        <div className="flex items-center justify-between text-xs text-muted">
          <span className="rounded-md bg-subtle px-2 py-1 font-medium">المالية · مهندس دولة</span>
          <span className="flex items-center gap-1 font-semibold text-brand-700 tabular-nums"><Clock3 className="size-3.5" />14:32</span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-subtle"><div className="h-full w-[45%] rounded-full bg-brand-600" /></div>
        <p className="mt-1.5 text-xs text-muted tabular-nums">السؤال 9 من 20</p>
        <p className="mt-4 font-semibold leading-relaxed">حسب القانون التنظيمي 130.13، يودع مشروع قانون المالية بمكتب مجلس النواب في أجل أقصاه:</p>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex items-center justify-between rounded-xl border border-line px-4 py-3">31 دجنبر</div>
          <div className="flex items-center justify-between rounded-xl border-[1.5px] border-ok bg-ok-soft px-4 py-3 font-medium">20 أكتوبر <CheckCircle2 className="size-4 text-ok" /></div>
          <div className="flex items-center justify-between rounded-xl border border-line px-4 py-3">30 يونيو</div>
        </div>
        <p className="mt-3 rounded-xl bg-subtle px-4 py-3 text-xs leading-relaxed text-muted"><b className="text-ok">صحيح.</b> يودع المشروع بالأسبقية بمجلس النواب في 20 أكتوبر على أبعد تقدير.</p>
      </div>
      <div className="absolute -top-6 -left-4 hidden items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-[var(--shadow-card)] sm:flex">
        <span className="grid size-10 place-items-center rounded-full bg-ok-soft text-ok"><Trophy className="size-5" /></span>
        <div><p className="text-sm font-bold tabular-nums">16/20</p><p className="text-xs text-muted">أفضل من 78٪ من المترشحين</p></div>
      </div>
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-semibold text-brand-600">{children}</p>;
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </div>
  );
}

function Feature({ icon: I, title, text, className, tint = "bg-brand-50 text-brand-600", children }: { icon: React.ElementType; title: string; text: string; className?: string; tint?: string; children: React.ReactNode }) {
  return (
    <div className={cn("lift flex flex-col rounded-3xl border border-line bg-white p-6", className)}>
      <span className={cn("grid size-12 place-items-center rounded-2xl", tint)}><I className="size-6" /></span>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-1 text-[15px] leading-relaxed text-muted">{text}</p>
      <div className="mt-auto">{children}</div>
    </div>
  );
}
