import { Clock, FileText, Lock, PenLine } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { Badge, EmptyState } from "~/components/ui";
import { abs, SITE_URL } from "~/lib/site";
import { WRITTEN_KINDS } from "~/lib/training";
import { cn, scoreText } from "~/lib/utils";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

export const metadata: Metadata = {
  title: "الاختبار الكتابي لمباريات الوظيفة العمومية: مواضيع إنشائية ودراسات حالة مع شبكة التصحيح",
  description: "تدرب على الاختبار الكتابي لمباريات التوظيف بالمغرب: مواضيع إنشائية، دراسات حالة، تحرير مذكرات ومواضيع تقنية، بالتوقيت، مع عناصر الجواب وشبكة التصحيح على 20.",
  alternates: { canonical: "/training/written" },
};

export default async function WrittenList({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const kind = (await searchParams).kind;
  const session = await auth();
  const uid = session?.user?.id;
  const goal = uid ? await db.user.findUnique({ where: { id: uid }, select: { goalCategoryId: true, goalCategory: { select: { ministryId: true } } } }) : null;

  const tasks = await db.writtenTask.findMany({
    where: { published: true, ...(kind && WRITTEN_KINDS[kind] ? { kind } : {}) },
    orderBy: [{ order: "asc" }, { createdAt: "desc" }],
    select: {
      id: true, title: true, kind: true, durationMin: true, isFree: true, lang: true, categoryId: true, ministryId: true,
      category: { select: { name: true } }, ministry: { select: { shortName: true, name: true } },
      attempts: uid ? { where: { userId: uid }, orderBy: { createdAt: "desc" }, take: 1, select: { id: true, selfScore: true, aiScore: true } } : false,
    },
  });
  // Tasks of my goal first: my specialty, then my ministry, then the general ones
  const rank = (t: (typeof tasks)[number]) =>
    goal?.goalCategoryId && t.categoryId === goal.goalCategoryId ? 0 : goal?.goalCategory && t.ministryId === goal.goalCategory.ministryId ? 1 : !t.categoryId && !t.ministryId ? 2 : 3;
  const sorted = [...tasks].sort((a, b) => rank(a) - rank(b));

  return (
    <>
      <JsonLd data={breadcrumb([["مباراتي", SITE_URL], ["التدريب", abs("/training")], ["الاختبار الكتابي", abs("/training/written")]])} />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-5xl px-4 py-10">
          <h1 className="text-3xl font-bold tracking-tight">الاختبار الكتابي</h1>
          <p className="mt-3 max-w-2xl text-muted">
            في كثير من المباريات يأتي بعد الأسئلة اختبار كتابي: موضوع إنشائي، دراسة حالة أو تحرير مذكرة. حرر جوابك في الوقت المحدد، ثم قارنه بعناصر الجواب وقيّمه بشبكة التصحيح التي تستعملها اللجان.
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            <Link href="/training/written" className={cn("rounded-full px-3 py-1.5 text-sm", !kind ? "bg-ink text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink")}>الكل</Link>
            {Object.entries(WRITTEN_KINDS).map(([k, l]) => (
              <Link key={k} href={`?kind=${k}`} className={cn("rounded-full px-3 py-1.5 text-sm", kind === k ? "bg-ink text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink")}>{l}</Link>
            ))}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-4 py-8">
        {!sorted.length ? (
          <EmptyState icon={<FileText className="size-6" />} title="لا توجد مواضيع هنا بعد" />
        ) : (
          <ul className="grid gap-3 md:grid-cols-2">
            {sorted.map((t) => {
              const last = Array.isArray(t.attempts) ? t.attempts[0] : undefined;
              const score = last?.aiScore ?? last?.selfScore ?? null;
              return (
                <li key={t.id}>
                  <Link href={`/training/written/${t.id}`} className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 hover:shadow-[var(--shadow-pop)]">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <Badge tone="brand">{WRITTEN_KINDS[t.kind] ?? t.kind}</Badge>
                      {t.lang === "fr" && <Badge>بالفرنسية</Badge>}
                      {t.isFree ? <Badge tone="ok">مجاني</Badge> : <Badge><Lock className="size-3" />للمشتركين</Badge>}
                    </span>
                    <span className="mt-3 font-bold leading-snug">{t.title}</span>
                    <span className="mt-1 text-sm text-muted">{t.category?.name ?? (t.ministry ? t.ministry.shortName || t.ministry.name : "كل المباريات")}</span>
                    <span className="mt-auto flex items-center justify-between pt-4 text-sm">
                      <span className="inline-flex items-center gap-1 text-muted"><Clock className="size-4" />{t.durationMin} دقيقة</span>
                      {last ? (
                        <span className="inline-flex items-center gap-1">حررته{score !== null && <b className={scoreText(score)}> · {score}/20</b>}</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-brand-700"><PenLine className="size-4" />حرر</span>
                      )}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
