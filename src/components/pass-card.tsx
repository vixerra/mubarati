import { Check, Ticket } from "lucide-react";

import { PassChoice } from "~/components/pass-choice";
import { SubscribeButton } from "~/components/subscribe-dialog";
import { ButtonLink } from "~/components/ui";
import { fmtDate } from "~/lib/concours";
import { fmtNum } from "~/lib/utils";
import { db } from "~/server/db";

/** The cheapest active one-month full subscription, offered next to a pass. */
const monthlyPlan = () =>
  db.plan.findFirst({ where: { active: true, concoursId: null, durationDays: { gte: 28, lte: 31 } }, orderBy: { priceMad: "asc" }, select: { id: true, name: true, priceMad: true, durationDays: true } });

export type PassPlan = { id: string; name: string; priceMad: number; durationDays: number; features: string; concours: { title: string; slug: string; examDate: Date | null } | null };

/** A concours pass offer: price, what it opens, until when, and the transfer pop-up. */
export async function PassCard({ plan, signedIn, owned, showConcours }: { plan: PassPlan; signedIn: boolean; owned?: Date | null; showConcours?: boolean }) {
  const until = plan.concours?.examDate ? `حتى ${fmtDate(new Date(plan.concours.examDate.getTime() + 86_400_000))}` : `${plan.durationDays} يوما`;
  const features = plan.features.split("\n").filter(Boolean);
  // Buying from here: the pass, with the monthly subscription as a second choice
  if (!owned && !showConcours) {
    const monthly = await monthlyPlan();
    if (monthly && monthly.priceMad > plan.priceMad) {
      const perks = ["كل امتحانات ودروس تخصصات هذه المباراة", "الامتحان الأبيض الكامل", plan.concours?.examDate ? "صالح حتى يوم الامتحان" : `صالح ${plan.durationDays} يوما`];
      return <PassChoice pass={{ id: plan.id, name: plan.name, priceMad: plan.priceMad, durationDays: plan.durationDays }} monthly={monthly} until={until} passPerks={perks} signedIn={signedIn} />;
    }
  }
  return (
    <div className="rounded-2xl border border-brand-600/30 bg-gradient-to-br from-brand-50 to-white p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-600 text-white"><Ticket className="size-5" /></span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{plan.name}</p>
          {showConcours && plan.concours && <p className="text-sm text-muted">{plan.concours.title}</p>}
          <p className="mt-1 flex items-baseline gap-1.5">
            <span className="text-3xl font-bold tracking-tight">{fmtNum(plan.priceMad)}</span>
            <span className="text-muted">درهم · {until}</span>
          </p>
        </div>
      </div>
      <ul className="mt-4 space-y-2 text-[15px]">
        {(features.length ? features : ["كل امتحانات ودروس تخصصات هذه المباراة", "الامتحان الأبيض الكامل والمباراة البيضاء", "أداء واحد، بدون تجديد تلقائي"]).map((f) => (
          <li key={f} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{f}</li>
        ))}
      </ul>
      {owned ? (
        <p className="mt-5 rounded-xl bg-ok-soft px-4 py-3 text-center text-sm font-medium text-ok">الباس مفعل حتى {fmtDate(owned)}</p>
      ) : showConcours && plan.concours ? (
        <ButtonLink href={`/concours/${plan.concours.slug}#pass`} variant="outline" className="mt-5 w-full">التفاصيل والاشتراك</ButtonLink>
      ) : (
        <SubscribeButton plan={{ id: plan.id, name: plan.name, priceMad: plan.priceMad, durationDays: plan.durationDays }} signedIn={signedIn} highlighted />
      )}
    </div>
  );
}
