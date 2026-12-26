import { Lock } from "lucide-react";
import { notFound, redirect } from "next/navigation";

import { ButtonLink, Card } from "~/components/ui";
import { canAccess, parseOptions } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { perAttempt } from "~/lib/utils";
import { ExamRunner } from "./exam-runner";

export default async function ExamPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user) redirect(`/login?callbackUrl=/exam/${id}`);

  const exam = await db.exam.findUnique({
    where: { id },
    include: { category: true, questions: { orderBy: { order: "asc" } } },
  });
  if (!exam?.published) notFound();

  if (!(await canAccess(session.user.id, exam.isFree))) {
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
      </div>
    );
  }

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
    />
  );
}
