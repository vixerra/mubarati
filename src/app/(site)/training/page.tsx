import { ArrowLeft, CalendarRange, ClipboardCheck, FileText, Medal, Mic, Timer } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { abs, SITE_URL } from "~/lib/site";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { sessionStatus } from "~/server/mock";
import { fmtDate } from "~/lib/concours";

export const metadata: Metadata = {
  title: "التدريب في ظروف المباراة: امتحان أبيض، مباراة بيضاء وطنية، الكتابي والشفوي",
  description:
    "استعد لمباراة الوظيفة العمومية كما في يوم الامتحان: امتحان أبيض كامل بالتوقيت، مباراة بيضاء وطنية بترتيب وطني، اختبارات كتابية بشبكة تصحيح، تحضير للمقابلة الشفوية، وخطة مراجعة شخصية حتى تاريخ مباراتك.",
  alternates: { canonical: "/training" },
};

export default async function TrainingHub() {
  const session = await auth();
  const [next, writtenCount, oralCount] = await Promise.all([
    db.mockSession.findFirst({ where: { published: true, endsAt: { gte: new Date() } }, orderBy: { startsAt: "asc" }, select: { slug: true, title: true, startsAt: true, endsAt: true, _count: { select: { registrants: true } } } }),
    db.writtenTask.count({ where: { published: true } }),
    db.oralQuestion.count({ where: { published: true } }),
  ]);
  const nextStatus = next ? sessionStatus(next) : null;

  const tools = [
    {
      href: "/plan", icon: CalendarRange, title: "خطة المراجعة الشخصية",
      text: "اختبار تشخيصي، ثم برنامج يومي حتى تاريخ مباراتك: الدروس، المحاور الضعيفة أولا، المراجعة والامتحانات البيضاء.",
      cta: session?.user ? "خطتي" : "أنشئ خطتك",
    },
    {
      href: "/ministries", icon: Timer, title: "امتحان أبيض كامل",
      text: "الامتحان المشترك ثم التخصص: 60 سؤالا في 90 دقيقة، بدون تصحيح حتى النهاية، مع النقطة حسب كل محور.",
      cta: "اختر تخصصك ثم «امتحان أبيض»",
    },
    {
      href: "/training/national", icon: Medal, title: "المباراة البيضاء الوطنية",
      text: "في موعد محدد، نفس الامتحان لكل مترشحي التخصص، ثم ترتيب وطني عند إغلاق المباراة.",
      cta: next ? (nextStatus === "live" ? "جارية الآن" : `القادمة: ${fmtDate(next.startsAt)}`) : "المواعيد",
    },
    {
      href: "/training/written", icon: FileText, title: "الاختبار الكتابي",
      text: `${writtenCount} موضوعا للإنشاء ودراسة الحالة والتركيب، بالتوقيت، مع عناصر الجواب وشبكة التصحيح.`,
      cta: "المواضيع",
    },
    {
      href: "/training/oral", icon: Mic, title: "التحضير للشفوي",
      text: `${oralCount} سؤالا تطرحها اللجان: الحافز، مهام الوزارة، وضعيات مهنية. محاكاة بالتوقيت وتسجيل صوتك.`,
      cta: "ابدأ المحاكاة",
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumb([["مباراتي", SITE_URL], ["التدريب", abs("/training")]])} />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-line">
            <ClipboardCheck className="size-4" /> التحضير كما في يوم المباراة
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">تدرّب في ظروف المباراة الحقيقية</h1>
          <p className="mt-3 max-w-2xl text-muted">
            الأسئلة وحدها لا تكفي: المباراة وقت محدود، ضغط، اختبار كتابي، ثم لجنة شفوية. هنا تتدرب على كل مرحلة، وتعرف أين تقف قبل اليوم الحقيقي.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        {next && (
          <Link href={`/training/national/${next.slug}`} className="mb-8 flex flex-wrap items-center gap-4 rounded-2xl border border-brand-600/30 bg-brand-50 p-5 hover:bg-brand-50/70">
            <span className="grid size-12 place-items-center rounded-xl bg-brand-600 text-white"><Medal className="size-6" /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-medium text-brand-700">{nextStatus === "live" ? "جارية الآن" : "المباراة البيضاء الوطنية القادمة"}</span>
              <span className="block text-lg font-bold">{next.title}</span>
              <span className="block text-sm text-muted">{fmtDate(next.startsAt)} · {next._count.registrants} مسجلا</span>
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-brand-700">{nextStatus === "live" ? "شارك" : "سجّل مجانا"} <ArrowLeft className="size-4" /></span>
          </Link>
        )}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.href + t.title} href={t.href} className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-[var(--shadow-pop)]">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><t.icon className="size-5" /></span>
              <h2 className="mt-4 text-lg font-bold">{t.title}</h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{t.text}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">{t.cta} <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" /></span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
