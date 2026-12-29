import { BadgeCheck } from "lucide-react";

import { PassCard } from "~/components/pass-card";
import { PlanCards } from "~/components/plan-cards";
import { ButtonLink, Card } from "~/components/ui";
import { daysLeft, fmtDate } from "~/lib/utils";
import { activePasses, activeSubscription } from "~/server/access";
import { db } from "~/server/db";
import { auth } from "~/server/auth";
import { MyPayments } from "./my-payments";
import { RedeemForm } from "./redeem-form";

export const metadata = { title: "الأسعار والاشتراك", description: "ابدأ مجانا: امتحان ودرس مجانيان في كل تخصص. اشتراك شهري أو سنوي يفتح كل الوزارات والدرجات والتخصصات.", alternates: { canonical: "/pricing" } };

export default async function PricingPage() {
  const session = await auth();
  const uid = session?.user?.id;
  const [sub, passes, passPlans] = await Promise.all([
    activeSubscription(uid),
    activePasses(uid),
    db.plan.findMany({
      where: { active: true, concours: { published: true, OR: [{ examDate: null }, { examDate: { gt: new Date() } }] } },
      orderBy: [{ concours: { examDate: "asc" } }, { order: "asc" }],
      include: { concours: { select: { title: true, slug: true, examDate: true } } },
    }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight">اشتراك واحد يفتح كل الشعب</h1>
        <p className="mt-3 text-lg text-muted">كل الامتحانات التجريبية، كل الملخصات، والامتحانات الجديدة فور إضافتها.</p>
      </div>

      {sub && (
        <Card className="mx-auto mt-10 flex max-w-2xl items-center gap-4 border-ok/40 bg-ok-soft p-5">
          <BadgeCheck className="size-8 shrink-0 text-ok" />
          <div>
            <p className="font-semibold">اشتراكك مفعّل{sub.plan ? ` (${sub.plan.name})` : ""}</p>
            <p className="text-sm text-muted">صالح حتى {fmtDate(sub.endsAt)} · بقي {daysLeft(sub.endsAt)} يوما. يمكنك تمديده بإدخال رمز جديد.</p>
          </div>
        </Card>
      )}

      {passes.map((p) => (
        <Card key={p.id} className="mx-auto mt-4 flex max-w-2xl items-center gap-4 border-ok/40 bg-ok-soft p-5">
          <BadgeCheck className="size-8 shrink-0 text-ok" />
          <div>
            <p className="font-semibold">{p.plan} مفعّل</p>
            <p className="text-sm text-muted">{p.concours.title} · صالح حتى {fmtDate(p.endsAt)}</p>
          </div>
        </Card>
      ))}

      {session?.user && <MyPayments />}

      <div className="mt-12"><PlanCards signedIn={!!session?.user} /></div>

      {passPlans.length > 0 && (
        <section className="mt-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold">تحضر لمباراة واحدة؟ خذ «باس المباراة»</h2>
            <p className="mt-2 text-muted">يفتح كل امتحانات ودروس تخصصات تلك المباراة فقط، إلى اليوم الموالي للامتحان الكتابي. أداء واحد بدون تجديد.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {passPlans.map((p) => <PassCard key={p.id} plan={p} signedIn={!!uid} showConcours owned={passes.find((x) => x.concours.slug === p.concours?.slug)?.endsAt} />)}
          </div>
        </section>
      )}

      <div id="redeem" className="mx-auto mt-16 grid grid-cols-1 max-w-4xl scroll-mt-24 gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">كيف أشترك؟</h2>
          <ol className="mt-5 space-y-5">
            {[
              ["اختر عرضك", "شهري أو سنوي، حسب موعد مباراتك."],
              ["أدِّ المبلغ وأرسل الوصل", "اضغط «اشترك» لترى الـRIB، حوّل المبلغ ثم ارفع صورة الوصل مع رقم هاتفك."],
              ["فعّل برمزك", "بعد التحقق نرسل لك رمز التفعيل عبر الهاتف، ويظهر هنا أيضا. أدخله ويُفتح كل المحتوى فورا."],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-600 font-semibold text-white">{i + 1}</span>
                <div><p className="font-semibold">{t}</p><p className="text-[15px] text-muted">{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
        <Card className="p-6">
          <h3 className="text-lg font-semibold">لديك رمز تفعيل؟</h3>
          <p className="mt-1 mb-5 text-sm text-muted">الرمز على شكل MB-XXXX-XXXX</p>
          {session?.user ? (
            <RedeemForm />
          ) : (
            <div className="space-y-3">
              <p className="text-sm">سجّل الدخول أولا ليُربط الاشتراك بحسابك.</p>
              <ButtonLink href="/login?callbackUrl=/pricing%23redeem" className="w-full">تسجيل الدخول</ButtonLink>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
