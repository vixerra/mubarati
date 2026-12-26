import { MinistryMark } from "~/components/ministry-mark";
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  Lightbulb,
  MousePointerClick,
  Search,
  Smartphone,
  Timer,
  XCircle,
} from "lucide-react";
import Link from "next/link";

import { PathFinder, type PathData } from "~/components/path-finder";
import { PlanCards } from "~/components/plan-cards";
import { TrackIcon } from "~/lib/icons";
import { cn, fmtNum } from "~/lib/utils";
import { getCatalog } from "~/server/catalog";

export default async function Home() {
  const { ministries, grades, specialties, questions, lessons } = await getCatalog();
  const exams = specialties.reduce((s, x) => s + x.exams.length, 0);

  const pathData: PathData = {
    ministries: ministries.map(({ slug, name, shortName, icon, logo }) => ({ slug, name, shortName, icon, logo })),
    grades: grades.map(({ slug, name, shortName, scale }) => ({ slug, name, shortName, scale })),
    specialties: specialties.map((s) => ({
      slug: s.slug, name: s.name, icon: s.icon, ministry: s.ministry.slug, grade: s.grade.slug,
      exams: s.exams.length, questions: s.exams.reduce((a, e) => a + e._count.questions, 0),
    })),
  };
  const gradeInfo = grades
    .map((g) => {
      const sp = specialties.filter((s) => s.grade.slug === g.slug);
      return { ...g, specialties: sp.length, exams: sp.reduce((a, s) => a + s.exams.length, 0) };
    })
    .filter((g) => g.specialties > 0);

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto grid grid-cols-1 max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-20">
          <div className="fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-medium text-brand-700">
              <span className="size-2 rounded-full bg-ok" />
              منصة التحضير لمباريات الوظيفة العمومية
            </p>
            <h1 className="mt-5 text-4xl leading-[1.25] font-bold tracking-tight sm:text-5xl sm:leading-[1.2]">
              ادخل المباراة
              <br />
              <span className="text-brand-600">وأنت تعرف ما سيُطرح</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              امتحانات على نمط المباريات السابقة لكل وزارة ولكل درجة: تقنيون، مهندسو الدولة، متصرفون. تصحيح فوري يشرح كل جواب، ودروس مركزة لما يتكرر في الاختبارات.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/register" className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand-600 px-6 font-semibold text-white shadow-sm transition-colors hover:bg-brand-700">
                ابدأ مجانا <ArrowLeft className="size-4" />
              </Link>
              <Link href="/ministries" className="inline-flex h-12 items-center rounded-xl border border-line bg-white px-6 font-semibold transition-colors hover:bg-subtle">
                تصفح الوزارات
              </Link>
            </div>
            <dl className="mt-9 grid max-w-lg grid-cols-4 divide-x divide-x-reverse divide-line rounded-2xl border border-line bg-white py-4">
              {[[ministries.length, "وزارات"], [gradeInfo.length, "درجات"], [exams, "امتحانا"], [questions, "سؤالا"]].map(([n, l]) => (
                <div key={String(l)} className="text-center">
                  <dt className="text-2xl font-bold text-brand-600 tabular-nums">{fmtNum(Number(n))}</dt>
                  <dd className="text-xs text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="finder" className="fade-up delay-1 scroll-mt-24">
            <PathFinder data={pathData} />
          </div>
        </div>
      </section>

      {/* ───────── Ministries ───────── */}
      <section id="ministries" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-20">
        <SectionTitle eyebrow="الوزارات" title="ابدأ من وزارتك" text="كل وزارة تضم درجاتها وتخصصاتها، ولكل تخصص امتحاناته ودروسه." />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ministries.map((m) => {
            const sp = specialties.filter((s) => s.ministry.slug === m.slug);
            const gs = grades.filter((g) => sp.some((s) => s.grade.slug === g.slug));
            return (
              <Link key={m.id} href={`/ministries/${m.slug}`} className="group">
                <div className="ring-glow flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-all group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-pop)]">
                  <div className="flex items-center gap-3">
                    <MinistryMark logo={m.logo} icon={m.icon} name={m.name} size="md" />
                    <h3 className="text-lg font-bold">{m.name}</h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{m.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{gs.map((g) => <span key={g.id} className="rounded-md bg-subtle px-2 py-1 text-xs">{g.shortName}</span>)}</div>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-brand-600">{sp.length} تخصصات <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /></span>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="mt-6 text-center"><Link href="/ministries" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">كل الوزارات والدرجات <ArrowLeft className="size-4" /></Link></div>
      </section>

      {/* ───────── How it works ───────── */}
      <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-24">
        <SectionTitle eyebrow="كيف تعمل المنصة" title="من التسجيل إلى يوم المباراة" />
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { I: Search, t: "اختر مباراتك", d: "الوزارة، ثم الدرجة، ثم تخصصك." },
            { I: BookOpenCheck, t: "راجع الدروس", d: "ما يتكرر في المباريات في صفحة واحدة." },
            { I: MousePointerClick, t: "تدرّب وتصحح", d: "جواب صحيح أم خاطئ؟ تعرف فورا ولماذا." },
            { I: Timer, t: "امتحان بالتوقيت", d: "ضغط يوم المباراة ونقطة على 20." },
          ].map(({ I, t, d }, i) => (
            <li key={t} className="rounded-2xl border border-line bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><I className="size-5" /></span>
                <span className="text-3xl font-bold text-brand-100 tabular-nums">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-semibold">{t}</h3>
              <p className="mt-1 text-[15px] text-muted">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── Features ───────── */}
      <section className="mx-auto max-w-6xl px-4 pt-24">
        <SectionTitle eyebrow="لماذا مباراتي؟" title="أدوات صُممت لتنجح" />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
          <Feature className="md:col-span-4" title="تصحيح فوري يشرح" text="بعد كل سؤال: الجواب الصحيح وسببه، لتفهم ولا تحفظ فقط.">
            <div className="mt-5 space-y-2">
              <div className="flex items-center gap-3 rounded-xl border-[1.5px] border-bad/50 bg-bad-soft px-4 py-2.5 text-sm"><XCircle className="size-4 text-bad" />30 يوما</div>
              <div className="flex items-center gap-3 rounded-xl border-[1.5px] border-ok bg-ok-soft px-4 py-2.5 text-sm"><CheckCircle2 className="size-4 text-ok" />60 يوما</div>
              <p className="rounded-xl bg-subtle px-4 py-2.5 text-sm"><b className="text-ok">التصحيح:</b> أجل الطعن بالإلغاء ستون يوما من النشر أو التبليغ.</p>
            </div>
          </Feature>
          <Feature className="md:col-span-2" title="وضع الامتحان المؤقت" text="عدّاد تنازلي وتسليم تلقائي.">
            <div className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-brand-50 py-5 text-3xl font-bold text-brand-700 tabular-nums"><Clock3 className="size-6" />08:42</div>
          </Feature>
          <Feature className="md:col-span-2" title="دروس بنقاط الامتحان" text="ما يجب حفظه مميز بوضوح.">
            <p className="mt-5 flex gap-2 rounded-xl bg-sun-soft p-3 text-sm"><Lightbulb className="size-4 shrink-0 text-sun" /><span><b className="text-warn">مهم للامتحان:</b> 111.14 جهات، 112.14 عمالات، 113.14 جماعات</span></p>
          </Feature>
          <Feature className="md:col-span-2" title="تتبع تقدمك" text="أفضل نقطة، المعدل، والمحاور الضعيفة.">
            <div className="mt-5 flex h-16 items-end gap-2">
              {[35, 50, 45, 70, 62, 85].map((h, i) => <span key={i} className="flex-1 rounded-t bg-brand-600" style={{ height: `${h}%`, opacity: 0.45 + i * 0.1 }} />)}
            </div>
          </Feature>
          <Feature className="md:col-span-2" title="على الهاتف والحاسوب" text={`${fmtNum(lessons)} درسا و${fmtNum(questions)} سؤالا في جيبك.`}>
            <div className="mt-5 grid place-items-center"><Smartphone className="size-12 text-brand-600" strokeWidth={1.4} /></div>
          </Feature>
        </div>
      </section>

      {/* ───────── Pricing ───────── */}
      <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-4 pt-24">
        <SectionTitle eyebrow="الأسعار" title="ابدأ مجانا، واشترك عندما تكون جاهزا" text="اشتراك واحد يفتح كل الوزارات وكل الدرجات وكل التخصصات." />
        <PlanCards />
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="mx-auto max-w-3xl px-4 pt-24">
        <SectionTitle eyebrow="أسئلة شائعة" title="قبل أن تبدأ" />
        <div className="divide-y divide-line rounded-2xl border border-line bg-white">
          {[
            ["هل الأسئلة مأخوذة من المباريات الرسمية؟", "الأسئلة مبنية على محاور ونمط المباريات السابقة لكل درجة (اختبار عام واختبار في التخصص)، لكنها مؤلفة من طرفنا وليست نسخا من الأوراق الرسمية."],
            ["ما الفرق بين الدرجات؟", "تقني الدرجة الثالثة (السلم 9) مستوى باك+2، ثم الدرجتان الثانية والأولى بمستوى أعلى، ومهندس الدولة (السلم 11). الأسئلة تزداد صعوبة مع الدرجة. الشروط الدقيقة يحددها إعلان كل مباراة."],
            ["هل يمكنني التجربة قبل الدفع؟", "نعم. أنشئ حسابا مجانيا وستجد امتحانا ودرسا مجانيين في كل تخصص."],
            ["كيف أدفع وأفعّل اشتراكي؟", "تؤدي المبلغ بتحويل بنكي أو في وكالة لتحويل الأموال، فتتوصل برمز تفعيل تدخله في صفحة الاشتراك ليُفتح كل المحتوى فورا."],
            ["هل الاشتراك يشمل كل الدرجات؟", "نعم. اشتراك واحد يفتح كل الوزارات والدرجات والتخصصات والدروس."],
          ].map(([q, a]) => (
            <details key={q} className="group px-6 py-4 [&_summary::-webkit-details-marker]:hidden">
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
      <section className="mx-auto max-w-6xl px-4 pt-24">
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-6 py-14 text-center text-white sm:px-12">
          <div className="zellige pointer-events-none absolute inset-0" />
          <h2 className="relative mx-auto max-w-2xl text-3xl leading-snug font-bold">كل امتحان تجريبي اليوم، نقطة إضافية يوم المباراة</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-white/85">أنشئ حسابك في أقل من دقيقة وابدأ أول امتحان مجاني في تخصصك.</p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 font-semibold text-brand-700 transition-colors hover:bg-brand-50">أنشئ حسابي المجاني <ArrowLeft className="size-4" /></Link>
            <Link href="/ministries" className="inline-flex h-12 items-center rounded-xl px-6 font-semibold text-white ring-1 ring-white/40 transition-colors hover:bg-white/10">تصفح الوزارات</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-semibold text-brand-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight">{title}</h2>
      {text && <p className="mt-3 text-muted">{text}</p>}
    </div>
  );
}

function Feature({ title, text, className, children }: { title: string; text: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("rounded-2xl border border-line bg-white p-6", className)}>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-1 text-[15px] text-muted">{text}</p>
      {children}
    </div>
  );
}
