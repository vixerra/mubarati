"use client";

import { MinistryMark } from "~/components/ministry-mark";
import { ArrowLeft, Check, RotateCcw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";

export type PathData = {
  ministries: { slug: string; name: string; shortName: string; icon: string; logo?: string }[];
  grades: { slug: string; name: string; shortName: string; scale: string }[];
  specialties: { slug: string; name: string; icon: string; ministry: string; grade: string; exams: number; questions: number }[];
};

const STEPS = ["الوزارة", "الدرجة", "التخصص"];

/** Three-tap selector: ministry → grade → specialty, then a direct link to its exams. */
export function PathFinder({ data }: { data: PathData }) {
  const [m, setM] = useState<string | null>(null);
  const [g, setG] = useState<string | null>(null);
  const [s, setS] = useState<string | null>(null);
  const step = !m ? 0 : !g ? 1 : 2;

  const grades = useMemo(() => data.grades.filter((x) => data.specialties.some((sp) => sp.ministry === m && sp.grade === x.slug)), [data, m]);
  const specs = data.specialties.filter((sp) => sp.ministry === m && sp.grade === g);
  const chosen = data.specialties.find((sp) => sp.slug === s);

  const reset = () => { setM(null); setG(null); setS(null); };

  return (
    <div className="border border-line bg-white shadow-[var(--shadow-card)] rounded-3xl p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="flex items-center gap-2 font-semibold"><Sparkles className="size-4 text-brand-600" />جد مباراتك في 3 نقرات</p>
        {m && <button onClick={reset} className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink"><RotateCcw className="size-3.5" />من جديد</button>}
      </div>

      {/* Stepper */}
      <ol className="mb-5 grid grid-cols-3 gap-2">
        {STEPS.map((label, i) => (
          <li key={label} className="flex flex-col gap-1.5">
            <span className={cn("h-1.5 rounded-full transition-colors", i < step || (i === 2 && s) ? "bg-brand-600" : i === step ? "bg-brand-200" : "bg-line")} />
            <span className={cn("text-xs", i <= step ? "font-medium text-ink" : "text-muted")}>{i + 1}. {label}</span>
          </li>
        ))}
      </ol>

      <div key={step} className="fade-up min-h-[196px]">
        {step === 0 && (
          <div className="grid grid-cols-1 gap-2.5">
            {data.ministries.map((x) => (
              <Option key={x.slug} onClick={() => setM(x.slug)} icon={x.icon} logo={x.logo} title={x.name} sub={`${data.specialties.filter((sp) => sp.ministry === x.slug).length} تخصصات`} />
            ))}
          </div>
        )}
        {step === 1 && (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {grades.map((x) => (
              <Option key={x.slug} onClick={() => setG(x.slug)} icon={x.slug.startsWith("tech") ? "wrench" : x.slug === "ing" ? "cog" : x.slug === "greffe" ? "gavel" : "landmark"} title={x.name} sub={x.scale} />
            ))}
          </div>
        )}
        {step === 2 && (
          <div className="grid grid-cols-1 gap-2.5">
            {specs.map((x) => (
              <Option key={x.slug} active={s === x.slug} onClick={() => setS(x.slug)} icon={x.icon} title={x.name} sub={`${x.exams} امتحانات · ${x.questions} سؤالا`} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
        <p className="min-w-0 truncate text-sm text-muted">
          {[data.ministries.find((x) => x.slug === m)?.shortName, data.grades.find((x) => x.slug === g)?.shortName, chosen?.name].filter(Boolean).join(" · ") || "اختر وزارتك للبدء"}
        </p>
        <Link
          href={chosen ? `/tracks/${chosen.slug}` : "#"}
          aria-disabled={!chosen}
          className={cn("inline-flex h-11 items-center gap-2 rounded-xl px-5 font-semibold text-white transition-all", chosen ? "bg-brand-600 shadow-sm hover:-translate-y-0.5" : "pointer-events-none bg-line text-muted")}
        >
          ابدأ التدريب <ArrowLeft className="size-4" />
        </Link>
      </div>
    </div>
  );
}

function Option({ icon, logo, title, sub, onClick, active }: { icon: string; logo?: string; title: string; sub: string; onClick: () => void; active?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-active={active}
      className={cn("ring-glow group flex items-center gap-3 rounded-2xl border bg-white px-4 py-3 text-start transition-all hover:-translate-y-0.5 hover:shadow-md", active ? "border-transparent shadow-md" : "border-line")}
    >
      {logo ? (
        <MinistryMark logo={logo} icon={icon} size="sm" className="size-10" />
      ) : (
        <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl transition-colors", active ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600 group-hover:bg-brand-100")}>
          <TrackIcon name={icon} className="size-5" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{title}</span>
        <span className="block text-xs text-muted">{sub}</span>
      </span>
      {active ? <Check className="size-5 text-brand-600" /> : <ArrowLeft className="size-4 text-muted opacity-0 transition-opacity group-hover:opacity-100" />}
    </button>
  );
}
