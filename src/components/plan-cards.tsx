import { Check, Ticket } from "lucide-react";
import Link from "next/link";

import { Badge, ButtonLink, Card } from "~/components/ui";
import { cn, fmtNum } from "~/lib/utils";
import { SubscribeButton } from "~/components/subscribe-dialog";
import { db } from "~/server/db";
import { PASS_PRICE } from "~/server/passes";

/** Without `signedIn` (landing page, kept static) the paid buttons lead to /pricing, where they open the payment pop-up. */
export async function PlanCards({ signedIn }: { signedIn?: boolean }) {
  const plans = await db.plan.findMany({ where: { active: true, concoursId: null }, orderBy: { order: "asc" } });
  const all = [
    { id: "free", name: "مجاني", priceMad: 0, durationDays: 0, highlighted: false, features: "امتحان واحد في كل شعبة\nملخص واحد في كل شعبة\nالتصحيح الفوري" },
    ...plans,
  ];
  return (
    <div>
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {all.map((p) => (
        <Card key={p.id} className={cn("relative flex flex-col p-6", p.highlighted && "border-brand-600 ring-4 ring-brand-600/10")}>
          {p.highlighted && <Badge tone="brand" className="absolute -top-3 start-6 bg-brand-600 text-white">الأكثر توفيرا</Badge>}
          <h3 className="font-semibold">{p.name}</h3>
          <p className="mt-3 flex items-baseline gap-1.5">
            <span className="text-4xl font-bold tracking-tight">{fmtNum(p.priceMad)}</span>
            <span className="text-muted">درهم{p.durationDays ? ` / ${p.durationDays >= 360 ? "سنة" : p.durationDays === 30 ? "شهر" : `${p.durationDays} يوما`}` : ""}</span>
          </p>
          <ul className="mt-5 flex-1 space-y-2.5 text-[15px]">
            {p.features.split("\n").filter(Boolean).map((f) => (
              <li key={f} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{f}</li>
            ))}
          </ul>
          {p.id === "free" ? (
            <ButtonLink href="/register" variant="outline" className="mt-6 w-full">ابدأ مجانا</ButtonLink>
          ) : signedIn === undefined ? (
            <ButtonLink href="/pricing" variant={p.highlighted ? "primary" : "outline"} className="mt-6 w-full">اشترك</ButtonLink>
          ) : (
            <SubscribeButton
              plan={{ id: p.id, name: p.name, priceMad: p.priceMad, durationDays: p.durationDays }}
              signedIn={signedIn}
              highlighted={p.highlighted}
            />
          )}
        </Card>
      ))}
    </div>
      <Link href="/concours" className="mt-4 flex items-center gap-3 rounded-2xl border border-dashed border-brand-200 bg-brand-50/60 p-4 transition-colors hover:bg-brand-50">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600 text-white"><Ticket className="size-5" /></span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">تحضر لمباراة واحدة فقط؟ كل المباريات بـ {PASS_PRICE} درهم</span>
          <span className="block text-sm text-muted">باس خاص بكل مباراة: يفتح امتحانات ودروس تخصصاتها إلى اليوم الموالي للامتحان الكتابي.</span>
        </span>
      </Link>
    </div>
  );
}
