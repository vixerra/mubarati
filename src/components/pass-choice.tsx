"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { SubscribeButton } from "~/components/subscribe-dialog";
import { cn, fmtNum } from "~/lib/utils";

type P = { id: string; name: string; priceMad: number; durationDays: number };

/** Two choices side by side: this concours's pass (picked by default) or every concours for a month. */
export function PassChoice({ pass, monthly, until, passPerks, signedIn }: { pass: P; monthly: P; until: string; passPerks: string[]; signedIn: boolean }) {
  const [pick, setPick] = useState<"pass" | "all">("pass");
  const extra = monthly.priceMad - pass.priceMad;
  const chosen = pick === "pass" ? pass : monthly;
  const perks = pick === "pass" ? passPerks : ["كل امتحانات ودروس جميع الوزارات والتخصصات", "تحضّر لأكثر من مباراة في نفس الوقت", "الامتحانات والمباريات البيضاء"];

  return (
    <div className="rounded-3xl border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
      <p className="text-lg font-bold">افتح كل شيء لهذه المباراة</p>
      <p className="text-sm text-muted">اختر ما يناسبك:</p>
      <div role="radiogroup" aria-label="اختر العرض" className="mt-4 space-y-4">
        <Option on={pick === "pass"} onPick={() => setPick("pass")} title={pass.name} sub={until} price={pass.priceMad} />
        <Option on={pick === "all"} onPick={() => setPick("all")} title={`كل المباريات لمدة ${monthly.durationDays <= 31 ? "شهر" : `${monthly.durationDays} يوما`}`} sub="كل الوزارات والتخصصات" price={monthly.priceMad}
          badge={extra > 0 ? `الأوفر · ${fmtNum(extra)} درهم زيادة فقط` : "الأوفر"} />
      </div>
      <ul className="mt-4 space-y-1.5 text-[15px]">
        {perks.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{f}</li>)}
      </ul>
      <SubscribeButton key={chosen.id} plan={chosen} signedIn={signedIn} highlighted className="mt-5 h-12 w-full text-base"
        label={pick === "pass" ? `خذ الباس · ${fmtNum(pass.priceMad)} درهم` : `اشترك شهرا · ${fmtNum(monthly.priceMad)} درهم`} />
      <p className="mt-2 text-center text-xs text-muted">أداء واحد بالتحويل، بدون تجديد تلقائي</p>
    </div>
  );
}

function Option({ on, onPick, title, sub, price, badge }: { on: boolean; onPick: () => void; title: string; sub: string; price: number; badge?: string }) {
  return (
    <button type="button" role="radio" aria-checked={on} onClick={onPick}
      className={cn("relative flex w-full items-start gap-3 rounded-2xl bg-white p-4 text-start transition-colors", badge && "pt-5", on ? "border-2 border-brand-600" : "border border-line hover:border-brand-600/50")}>
      {badge && <span className="absolute -top-3 start-4 rounded-full bg-brand-600 px-2.5 py-0.5 text-xs font-bold text-white">{badge}</span>}
      <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2", on ? "border-brand-600" : "border-line")}>
        {on && <span className="size-2.5 rounded-full bg-brand-600" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{title}</span>
        <span className="block text-sm text-muted">{sub}</span>
      </span>
      <span className="text-end"><span className="block text-2xl leading-none font-bold tabular-nums">{fmtNum(price)}</span><span className="text-xs text-muted">درهم</span></span>
    </button>
  );
}
