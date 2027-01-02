import { CheckCircle2, Mic } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { Card } from "~/components/ui";
import { abs, clip, SITE_URL } from "~/lib/site";
import { activePasses, activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { concoursLang, oralForCategory } from "~/server/oral";

import { OralBank, OralSimulator, type OralQ } from "../simulator";

const load = (slug: string) =>
  db.category.findUnique({
    where: { slug },
    select: {
      id: true, slug: true, name: true, published: true, ministryId: true,
      ministry: { select: { name: true, shortName: true, published: true } }, grade: { select: { name: true } },
      exams: { where: { published: true }, select: { lang: true, isCommon: true } },
    },
  });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = await load((await params).slug);
  if (!c?.published) return {};
  const title = `الشفوي: ${c.grade.name} ${c.name} · ${c.ministry.shortName}`;
  return {
    title, alternates: { canonical: `/training/oral/${c.slug}` },
    description: clip(`أسئلة المقابلة الشفوية لمباراة ${c.grade.name} ${c.name} (${c.ministry.name}): أسئلة عامة، أسئلة الوزارة، وأسئلة تقنية خاصة بالتخصص، مع ما تنتظره اللجنة ومحاكاة بالتوقيت.`),
  };
}

const GUIDE: Record<"ar" | "fr", [string, string[]][]> = {
  ar: [
    ["قبل المقابلة", ["اقرأ مهام الوزارة وهيكلتها", "حضّر تقديما لنفسك في دقيقتين", "راجع أسئلة التخصص التقنية أسفله"]],
    ["أثناء المقابلة", ["خذ ثانيتين للتفكير ثم أجب: فكرة، مثال، خلاصة", "إن لم تعرف الجواب قل ذلك بهدوء", "انظر إلى كل أعضاء اللجنة"]],
  ],
  fr: [
    ["Avant l'entretien", ["Relisez les missions du ministère", "Préparez une présentation de deux minutes", "Révisez les questions techniques de votre spécialité ci-dessous"]],
    ["Pendant l'entretien", ["Prenez deux secondes, puis répondez : idée, exemple, conclusion", "Si vous ne savez pas, dites-le calmement", "Regardez tous les membres du jury"]],
  ],
};

export default async function SpecialtyOralPage({ params }: { params: Promise<{ slug: string }> }) {
  const cat = await load((await params).slug);
  if (!cat?.published || !cat.ministry.published) notFound();

  const session = await auth();
  const uid = session?.user?.id;
  const premium = uid ? !!(await activeSubscription(uid)) || (await isAdmin(uid)) || (await activePasses(uid)).some((p) => p.categoryIds.includes(cat.id)) : false;
  const lang = concoursLang(cat.exams);
  const rows = await oralForCategory(cat, lang);
  const questions: OralQ[] = rows.map((q) => ({
    id: q.id, kind: q.kind, question: q.question, tips: q.tips, sample: premium ? q.sample : null,
    ministry: q.ministry ? q.ministry.shortName || q.ministry.name : null, ministryId: q.ministryId,
  }));
  const technical = rows.filter((q) => q.kind === "technical").length;

  return (
    <>
      <JsonLd data={breadcrumb([["مباراتي", SITE_URL], ["الشفوي", abs("/training/oral")], [cat.name, abs(`/training/oral/${cat.slug}`)]])} />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-5xl px-4 py-8">
          <Link href={`/tracks/${cat.slug}`} className="text-sm text-muted hover:text-ink">← {cat.name}</Link>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-brand-700 ring-1 ring-line"><Mic className="size-4" />المقابلة الشفوية</p>
          <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">الشفوي: {cat.grade.name} · {cat.name}</h1>
          <p className="mt-2 text-muted">{cat.ministry.name} · {questions.length} سؤالا، منها {technical} أسئلة تقنية خاصة بالتخصص{lang === "fr" ? " · الأسئلة التقنية بالفرنسية كما في المباراة" : ""}.</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
        {questions.length >= 3 ? (
          <OralSimulator questions={questions} ministries={[]} defaultMinistry="" premium={premium} />
        ) : (
          <Card className="p-6 text-muted">لا توجد بعد أسئلة كافية لهذا التخصص. <Link href="/training/oral" className="font-medium text-brand-600 hover:underline">تدرب على الأسئلة العامة</Link>.</Card>
        )}
        <section className="grid gap-4 md:grid-cols-2" dir={lang === "fr" ? "ltr" : undefined}>
          {GUIDE[lang].map(([title, items]) => (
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
