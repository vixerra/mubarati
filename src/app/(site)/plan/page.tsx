import { CalendarRange, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { Card } from "~/components/ui";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { buildPlan } from "~/server/plan";
import { dayKey } from "~/server/study";

import { PlanView } from "./plan-view";
import { GoalSetup } from "./goal-setup";

export const metadata: Metadata = { title: "خطة المراجعة الشخصية", robots: { index: false, follow: false } };

export default async function PlanPage() {
  const session = await auth();
  if (!session?.user) redirect("/login?callbackUrl=/plan");
  const [plan, cats] = await Promise.all([
    buildPlan(db, session.user.id),
    db.category.findMany({ where: { published: true }, orderBy: [{ ministry: { order: "asc" } }, { order: "asc" }], select: { id: true, name: true, ministry: { select: { shortName: true } }, grade: { select: { shortName: true } } } }),
  ]);
  const categories = cats.map((c) => ({ id: c.id, name: c.name, ministry: c.ministry.shortName, grade: c.grade.shortName }));

  return (
    <div className="bg-subtle/60 pb-16">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {plan.ready ? (
          <PlanView plan={plan} today={dayKey()} categories={categories} />
        ) : (
          <div className="mx-auto max-w-3xl">
            <Card className="p-6 sm:p-8">
              <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><CalendarRange className="size-6" /></span>
              <h1 className="mt-4 text-2xl font-bold tracking-tight">خطة مراجعة على مقاسك</h1>
              <p className="mt-2 text-muted">اختر التخصص الذي تحضّره وتاريخ المباراة، ونبني لك برنامجا يوميا حتى ذلك اليوم:</p>
              <ul className="mt-4 space-y-2 text-sm">
                {["اختبار تشخيصي لمعرفة مستواك في كل محور", "المحاور الأضعف أولا، والدروس التي لم تقرأها بعد", "مراجعة أخطائك في الوقت المناسب", "امتحانات بيضاء متقاربة كلما اقترب الموعد، ثم الكتابي والشفوي"].map((x) => (
                  <li key={x} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" />{x}</li>
                ))}
              </ul>
              <div className="mt-6 border-t border-line pt-6"><GoalSetup categories={categories} /></div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
