import { Brain, Crown, Flag, Flame, Medal, Star, Sun, TrendingUp } from "lucide-react";
import type { ReactNode } from "react";

import { cn, daysLeft, scoreTone } from "~/lib/utils";

export const TZ = "Africa/Casablanca";
export const dayKey = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD
export const round1 = (n: number) => Math.round(n * 10) / 10;
export const ORAL = 12; // usual minimum written mark to reach the oral

/* ───────────────────────── Pieces ───────────────────────── */

export function BadgeIcon({ name }: { name: string }) {
  const I = { flag: Flag, medal: Medal, star: Star, flame: Flame, crown: Crown, brain: Brain, sun: Sun }[name] ?? Star;
  return <I className="size-5" />;
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[15px]", className)}>{children}</span>;
}

export function SectionHead({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-baseline gap-3">
      <div className="flex-1">
        <h2 className="text-lg font-bold">{title}</h2>
        {text && <p className="text-sm text-muted">{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function Stat({ label, value, unit, extra }: { label: string; value: string; unit?: string; extra?: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <dt className="whitespace-nowrap text-muted">{label}</dt>
      <dd className="flex items-baseline gap-1.5 text-xl font-bold tabular-nums">{extra}{value}{unit && <span className="text-sm font-medium text-muted">{unit}</span>}</dd>
    </div>
  );
}

/** Large progress ring with a count-up stroke. */
export function BigRing({ value, label, sub }: { value: number; label: string; sub: string }) {
  const r = 50, c = 2 * Math.PI * r;
  return (
    <div className="relative size-32 shrink-0">
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-subtle)" strokeWidth="11" />
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-brand-600)" strokeWidth="11" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value))} className="ring-anim" style={{ ["--ring-c" as string]: `${c}` }} />
      </svg>
      <span className="absolute inset-0 grid place-content-center text-center">
        <span className="text-2xl font-bold tabular-nums" dir="ltr">{label}</span>
        <span className="text-sm text-muted">{sub}</span>
      </span>
    </div>
  );
}

/** Line chart of scores (oldest → newest), with the oral threshold. Pure SVG. */
export function ScoreChart({ scores }: { scores: number[] }) {
  const W = 640, H = 220, px = 28, py = 16;
  const x = (i: number) => px + (i * (W - px * 2)) / Math.max(1, scores.length - 1);
  const y = (s: number) => py + (1 - s / 20) * (H - py * 2);
  const line = scores.map((s, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(s).toFixed(1)}`).join(" ");
  const area = `${line} L${x(scores.length - 1).toFixed(1)},${y(0)} L${x(0).toFixed(1)},${y(0)} Z`;
  return (
    <div dir="ltr">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="تطور النقط">
        {[0, 5, 10, 15, 20].map((g) => (
          <g key={g}>
            <line x1={px} x2={W - px} y1={y(g)} y2={y(g)} stroke="var(--color-line)" strokeDasharray={g === 0 ? undefined : "3 5"} />
            <text x={px - 8} y={y(g) + 4} fontSize="11" textAnchor="end" fill="var(--color-muted)">{g}</text>
          </g>
        ))}
        <line x1={px} x2={W - px} y1={y(ORAL)} y2={y(ORAL)} stroke="var(--color-ok)" strokeWidth="1.5" strokeDasharray="6 4" />
        <text x={W - px} y={y(ORAL) - 6} fontSize="11" textAnchor="end" fill="var(--color-ok)" fontWeight="600">عتبة الشفوي {ORAL}</text>
        <path d={area} fill="var(--color-brand-500)" opacity="0.1" />
        <path d={line} fill="none" stroke="var(--color-brand-600)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {scores.map((s, i) => (
          <circle key={i} cx={x(i)} cy={y(s)} r={i === scores.length - 1 ? 5 : 3.5} fill="white" stroke={s >= ORAL ? "var(--color-ok)" : s >= 10 ? "var(--color-warn)" : "var(--color-bad)"} strokeWidth="2.5">
            <title>{`${s}/20`}</title>
          </circle>
        ))}
      </svg>
    </div>
  );
}

export function ChartEmpty() {
  return (
    <div className="grid h-44 place-items-center rounded-xl border border-dashed border-line text-center text-sm text-muted">
      <div><TrendingUp className="mx-auto mb-2 size-6 text-brand-500" />أنجز محاولتين على الأقل لرؤية تطور نقطك</div>
    </div>
  );
}

/** 26-week activity calendar, one cell per day, stretched to the card width. */
export function Heatmap({ perDay, today }: { perDay: Map<string, number>; today: Date }) {
  const weeks = 26;
  // Start on the Monday (week starts Monday) of the first week
  const dow = (Number(new Date(today.toLocaleString("en-US", { timeZone: TZ })).getDay()) + 6) % 7;
  const start = new Date(today.getTime() - ((weeks - 1) * 7 + dow) * 86_400_000);
  const cols = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const date = new Date(start.getTime() + (w * 7 + d) * 86_400_000);
      const k = dayKey(date);
      return { k, n: perDay.get(k) ?? 0, future: date > today };
    }),
  );
  const shade = (n: number) => (n === 0 ? "bg-subtle" : n === 1 ? "bg-brand-100" : n <= 3 ? "bg-brand-500/70" : "bg-brand-700");
  const total = cols.flat().reduce((s, c) => s + c.n, 0);
  return (
    <div dir="ltr">
      <div className="grid gap-[3px] sm:gap-1" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}>
        {cols.map((col, i) => (
          <div key={i} className="grid gap-[3px] sm:gap-1">
            {col.map((c) => (
              <span key={c.k} title={`${c.k} · ${c.n}`} className={cn("aspect-square w-full rounded-[3px] sm:rounded-[4px]", c.future ? "bg-transparent" : shade(c.n))} />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-muted" dir="rtl">
        <span>{total} محاولة خلال 6 أشهر</span>
        <span className="flex items-center gap-1" dir="ltr">
          أقل
          {["bg-subtle", "bg-brand-100", "bg-brand-500/70", "bg-brand-700"].map((c) => <span key={c} className={cn("size-3 rounded-[3px]", c)} />)}
          أكثر
        </span>
      </div>
    </div>
  );
}

/** Small progress ring, value in [0, 1]. */
export function Ring({ value, label }: { value: number; label: string }) {
  const r = 22, c = 2 * Math.PI * r;
  return (
    <div className="relative size-14 shrink-0">
      <svg viewBox="0 0 56 56" className="size-full -rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="var(--color-subtle)" strokeWidth="6" />
        <circle cx="28" cy="28" r={r} fill="none" stroke="var(--color-brand-600)" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, value))} />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-xs font-semibold tabular-nums" dir="ltr">{label}</span>
    </div>
  );
}

export function ScoreDot({ score }: { score: number }) {
  const t = scoreTone(score);
  return <span className={cn("grid size-9 shrink-0 place-items-center rounded-lg text-xs font-bold tabular-nums", t === "ok" ? "bg-ok-soft text-ok" : t === "warn" ? "bg-warn-soft text-warn" : "bg-bad-soft text-bad")}>{score}</span>;
}

export function SubBar({ start, end }: { start: Date; end: Date }) {
  const total = +end - +start, used = Math.min(total, Math.max(0, Date.now() - +start));
  const left = daysLeft(end);
  return (
    <div className="mt-4">
      <div className="flex justify-between text-xs text-muted"><span>{left} يوما متبقيا</span><span>{Math.round((used / total) * 100)}%</span></div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-subtle">
        <div className={cn("h-full rounded-full", left <= 7 ? "bg-warn" : "bg-ok")} style={{ width: `${(used / total) * 100}%` }} />
      </div>
    </div>
  );
}
