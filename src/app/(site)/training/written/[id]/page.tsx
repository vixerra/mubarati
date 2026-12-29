import { Clock, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge, ButtonLink, Card } from "~/components/ui";
import { fmtDate } from "~/lib/concours";
import { WRITTEN_KINDS } from "~/lib/training";
import { scoreText } from "~/lib/utils";
import { canAccess } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";

import { WrittenEditor } from "./editor";

const load = (id: string) =>
  db.writtenTask.findFirst({ where: { id, published: true }, include: { category: { select: { name: true, slug: true } }, ministry: { select: { shortName: true, name: true } } } });

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const t = await load((await params).id);
  return t ? { title: `${t.title} · الاختبار الكتابي`, description: t.prompt.slice(0, 155), alternates: { canonical: `/training/written/${t.id}` } } : {};
}

export default async function WrittenTaskPage({ params }: { params: Promise<{ id: string }> }) {
  const t = await load((await params).id);
  if (!t) notFound();
  const session = await auth();
  const uid = session?.user?.id;
  const allowed = uid ? await canAccess(uid, t.isFree, t.categoryId) : false;
  const past = uid ? await db.writtenAttempt.findMany({ where: { userId: uid, taskId: t.id }, orderBy: { createdAt: "desc" }, take: 5, select: { id: true, createdAt: true, selfScore: true, aiScore: true } }) : [];
  const fr = t.lang === "fr";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <Link href="/training/written" className="text-sm text-muted hover:text-ink">← الاختبار الكتابي</Link>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge tone="brand">{WRITTEN_KINDS[t.kind] ?? t.kind}</Badge>
        <Badge><Clock className="size-3" />{t.durationMin} دقيقة</Badge>
        {t.wordsMin > 0 && <Badge>{t.wordsMin} كلمة على الأقل</Badge>}
      </div>
      <h1 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{t.title}</h1>
      <p className="mt-1 text-muted">{t.category?.name ?? (t.ministry ? t.ministry.shortName || t.ministry.name : "كل المباريات")}</p>

      <Card className="mt-6 p-5 sm:p-6" dir={fr ? "ltr" : "rtl"}>
        <p className="text-sm font-semibold text-muted">{fr ? "Sujet" : "الموضوع"}</p>
        <p className="mt-2 text-lg leading-8 whitespace-pre-line">{t.prompt}</p>
      </Card>

      <div className="mt-6">
        {!uid ? (
          <ButtonLink href={`/login?callbackUrl=/training/written/${t.id}`} size="lg">سجّل الدخول لتحرير جوابك</ButtonLink>
        ) : !allowed ? (
          <div className="rounded-2xl border border-line bg-subtle p-5">
            <p className="flex items-center gap-2 font-semibold"><Lock className="size-4" />هذا الموضوع خاص بالمشتركين</p>
            <p className="mt-1 text-sm text-muted">اشترك لتتدرب على كل مواضيع الاختبار الكتابي، مع عناصر الجواب وشبكة التصحيح.</p>
            <ButtonLink href="/pricing" className="mt-3">عروض الاشتراك</ButtonLink>
          </div>
        ) : (
          <WrittenEditor taskId={t.id} durationMin={t.durationMin} wordsMin={t.wordsMin} lang={t.lang} />
        )}
      </div>

      {past.length > 0 && (
        <section className="mt-10">
          <h2 className="font-bold">محاولاتك السابقة</h2>
          <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-white">
            {past.map((a) => {
              const s = a.aiScore ?? a.selfScore;
              return (
                <li key={a.id}>
                  <Link href={`/training/written/result/${a.id}`} className="flex items-center justify-between p-4 hover:bg-subtle">
                    <span className="text-muted">{fmtDate(a.createdAt)}</span>
                    {s !== null ? <b className={scoreText(s)}>{s}/20</b> : <span className="text-sm text-brand-700">قيّم جوابك</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
