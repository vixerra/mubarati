import { CheckCircle2, ChevronLeft, Mic } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { Card } from "~/components/ui";
import { abs, SITE_URL } from "~/lib/site";
import { activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

import { OralBank, OralSimulator, type OralQ } from "./simulator";

export const metadata: Metadata = {
  title: "التحضير للمقابلة الشفوية في مباريات الوظيفة العمومية: أسئلة اللجنة ونصائح",
  description: "استعد للمقابلة الشفوية في مباريات التوظيف بالمغرب: الأسئلة التي تطرحها اللجان (الحافز، مهام الوزارة، وضعيات مهنية)، ما تنتظره اللجنة، ومحاكاة بالتوقيت مع تسجيل صوتك.",
  alternates: { canonical: "/training/oral" },
};

const GUIDE = [
  ["قبل المقابلة", ["اقرأ مهام الوزارة وهيكلتها والمشاريع الكبرى الجارية", "حضّر تقديما لنفسك في دقيقتين: التكوين، التجربة، لماذا هذا المنصب", "راجع أهم مواد تخصصك: اللجنة تطرح سؤالا أو سؤالين تقنيين"]],
  ["أثناء المقابلة", ["حيّ اللجنة واجلس بعد الإذن، وانظر إلى كل الأعضاء", "خذ ثانيتين للتفكير قبل الجواب، ونظّمه: فكرة، مثال، خلاصة", "إن لم تعرف الجواب قل ذلك بهدوء، واذكر كيف ستبحث عنه"]],
  ["ما يقيّم", ["التواصل والوضوح", "معرفة الإدارة والمنصب", "الحافز وروح المرفق العام", "المعارف التقنية وحسن التصرف في الوضعيات"]],
] as const;

export default async function OralPage() {
  const session = await auth();
  const uid = session?.user?.id;
  const premium = uid ? !!(await activeSubscription(uid)) || (await isAdmin(uid)) : false;
  const [rows, goal] = await Promise.all([
    // Questions tied to specialties, and French ones, are shown on each specialty's own oral page
    db.oralQuestion.findMany({ where: { published: true, lang: "ar", categories: { none: {} } }, orderBy: [{ order: "asc" }], include: { ministry: { select: { id: true, shortName: true, name: true } } } }),
    uid ? db.user.findUnique({ where: { id: uid }, select: { goalCategory: { select: { ministryId: true, slug: true, name: true } } } }) : null,
  ]);
  // Sample answers are sent to subscribers only; the others get null (shown as locked)
  const questions: OralQ[] = rows.map((q) => ({
    id: q.id, kind: q.kind, question: q.question, tips: q.tips, sample: premium ? q.sample : null,
    ministry: q.ministry ? q.ministry.shortName || q.ministry.name : null, ministryId: q.ministryId,
  }));
  const ministries = [...new Map(rows.filter((q) => q.ministry).map((q) => [q.ministry!.id, { id: q.ministry!.id, name: q.ministry!.shortName || q.ministry!.name }])).values()];
  const defaultMinistry = ministries.find((m) => m.id === goal?.goalCategory?.ministryId)?.id ?? "";

  return (
    <>
      <JsonLd
        data={[
          breadcrumb([["مباراتي", SITE_URL], ["التدريب", abs("/training")], ["الشفوي", abs("/training/oral")]]),
          {
            "@context": "https://schema.org", "@type": "FAQPage",
            mainEntity: rows.filter((q) => q.tips).slice(0, 12).map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.tips } })),
          },
        ]}
      />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-line"><Mic className="size-4" />المقابلة الشفوية</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight">استعد للجنة كما يجب</h1>
          <p className="mt-3 max-w-2xl text-muted">كثير من المترشحين ينجحون في الكتابي ويخسرون في الشفوي بسبب التوتر وغياب التحضير. تدرّب على الأسئلة المتكررة بصوت مرتفع، وبالتوقيت.</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-8">
        {goal?.goalCategory && (
          <Link href={`/training/oral/${goal.goalCategory.slug}`} className="flex items-center justify-between gap-3 rounded-2xl bg-brand-50 p-4 font-medium text-brand-700 ring-1 ring-brand-600/20 hover:bg-brand-100">
            <span>الشفوي الخاص بمباراتك: {goal.goalCategory.name}، مع الأسئلة التقنية للتخصص</span><ChevronLeft className="size-4 shrink-0" />
          </Link>
        )}
        <OralSimulator questions={questions} ministries={ministries} defaultMinistry={defaultMinistry} premium={premium} />
        <section className="grid gap-4 md:grid-cols-3">
          {GUIDE.map(([title, items]) => (
            <Card key={title} className="p-5">
              <h2 className="font-bold">{title}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {items.map((x) => <li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" />{x}</li>)}
              </ul>
            </Card>
          ))}
        </section>
        <OralBank questions={questions} premium={premium} />
      </div>
    </>
  );
}
