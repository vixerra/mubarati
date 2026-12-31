import { Lock } from "lucide-react";
import { notFound, redirect } from "next/navigation";

import { ButtonLink, Card } from "~/components/ui";
import { canAccess, isAdmin, parseOptions, premiumFor } from "~/server/access";
import { auth } from "~/server/auth";
import { PassCard } from "~/components/pass-card";
import { passForSpecialty } from "~/server/passes";
import { db } from "~/server/db";
import { perAttempt } from "~/lib/utils";
import { ExamRunner } from "./exam-runner";

export const metadata = { title: "امتحان", robots: { index: false, follow: false } };

export default async function ExamPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ offer?: string }> }) {
  const { id } = await params;
  const { offer } = await searchParams;
  const session = await auth();
  if (!session?.user) redirect(`/login?callbackUrl=/exam/${id}`);

  const exam = await db.exam.findUnique({
    where: { id },
    include: { category: true, questions: { orderBy: { order: "asc" } } },
  });
  if (!exam?.published) notFound();

  if (!(await canAccess(session.user.id, exam.isFree, exam.categoryId))) {
    const pass = await passForSpecialty(exam.category.slug);
    return (
      <div className="mx-auto max-w-lg px-4 py-20">
        <Card className="p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Lock className="size-6" /></span>
          <h1 className="mt-5 text-2xl font-bold">هذا الامتحان للمشتركين</h1>
          <p className="mt-2 text-muted">اشترك لفتح «{exam.title}» وكل امتحانات وملخصات جميع الشعب.</p>
          <div className="mt-6 flex justify-center gap-2">
            <ButtonLink href="/pricing">عروض الاشتراك</ButtonLink>
            <ButtonLink href={`/tracks/${exam.category.slug}`} variant="outline">رجوع</ButtonLink>
          </div>
        </Card>
        {pass && <div className="mt-4"><PassCard plan={pass} signedIn /></div>}
      </div>
    );
  }

  // Free users get the subscription offer when they finish (not while a transfer is awaiting validation)
  const userId = session.user.id;
  const [sub, admin, pending] = await Promise.all([
    premiumFor(userId, exam.categoryId),
    isAdmin(userId),
    db.paymentRequest.count({ where: { userId, status: "PENDING" } }),
  ]);
  // Admins can preview the offer with ?offer=1
  const upsell =
    (sub || admin || pending) && !(admin && offer === "1")
      ? null
      : (await db.plan.findMany({ where: { active: true, OR: [{ concoursId: null }, { concours: { specialties: { some: { id: exam.categoryId } }, OR: [{ examDate: null }, { examDate: { gt: new Date() } }] } }] }, orderBy: { order: "asc" }, select: { id: true, name: true, priceMad: true, durationDays: true, highlighted: true } }));

  const best = await db.attempt.aggregate({ where: { userId: session.user.id, examId: id }, _max: { score: true }, _count: true });

  return (
    <ExamRunner
      exam={{
        id: exam.id,
        title: exam.title,
        lang: exam.lang,
        durationMin: exam.durationMin,
        perAttempt: perAttempt(exam.questions.length, exam.perAttempt),
        track: { name: exam.category.name, slug: exam.category.slug },
        // The whole bank, without answers: the runner draws and shuffles a new paper on every attempt
        questions: exam.questions.map((q) => ({ id: q.id, text: q.text, options: parseOptions(q.options) })),
      }}
      best={best._max.score}
      attempts={best._count}
      upsell={upsell?.length ? upsell : null}
    />
  );
}
