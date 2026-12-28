import { BookOpen, CheckCircle2, Clock3, Network } from "lucide-react";
import Link from "next/link";

import { MinistryMark } from "~/components/ministry-mark";
import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { duration, type Course } from "~/server/courses";

/** Solid tints for course covers, picked from the slug so a course keeps its colour. */
const TINTS = [
  "bg-brand-50 text-brand-600",
  "bg-emerald-50 text-emerald-600",
  "bg-amber-50 text-amber-600",
  "bg-violet-50 text-violet-600",
  "bg-sky-50 text-sky-600",
  "bg-rose-50 text-rose-600",
];
export const courseTint = (slug: string) => TINTS[[...slug].reduce((a, ch) => a + ch.charCodeAt(0), 0) % TINTS.length]!;

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full bg-line", className)} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn("bar-anim h-full rounded-full", value >= 100 ? "bg-ok" : "bg-brand-600")} style={{ width: `${Math.max(value, value > 0 ? 4 : 0)}%` }} />
    </div>
  );
}

export function CourseCard({ c, showMinistry = true }: { c: Course; showMinistry?: boolean }) {
  const pct = c.lessons.length ? (c.done / c.lessons.length) * 100 : 0;
  return (
    <Link href={`/lessons/${c.slug}`} className="group block h-full">
      <article className="lift flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
        {/* Cover */}
        <div className={cn("relative flex h-28 items-center justify-center", courseTint(c.slug))}>
          <span className="zellige-soft absolute inset-0 opacity-60" aria-hidden />
          <TrackIcon name={c.icon} className="relative size-11" />
          <span className="absolute start-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-ink shadow-sm">{c.grade.shortName || c.grade.name}</span>
          {c.done === c.lessons.length && c.done > 0 && (
            <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full bg-ok px-2.5 py-0.5 text-xs font-semibold text-white"><CheckCircle2 className="size-3.5" />مكتمل</span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          {showMinistry && (
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="sm" tone="soft" className="!size-5 !rounded-md !p-0.5" />
              <span className="truncate">{c.ministry.shortName || c.ministry.name}</span>
            </p>
          )}
          <h3 className="mt-2 font-bold leading-snug group-hover:text-brand-600">{c.name}</h3>

          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-muted">
            <span className="inline-flex items-center gap-1"><BookOpen className="size-3.5" />{c.lessons.length} دروس</span>
            <span className="inline-flex items-center gap-1"><Clock3 className="size-3.5" />{duration(c.minutes)}</span>
            {c.diagrams > 0 && <span className="inline-flex items-center gap-1"><Network className="size-3.5" />{c.diagrams} مخطط</span>}
          </div>

          <div className="mt-auto pt-4">
            {c.done > 0 ? (
              <>
                <ProgressBar value={pct} />
                <p className="mt-1.5 text-xs text-muted">{c.done}/{c.lessons.length} دروس مقروءة</p>
              </>
            ) : (
              <p className="text-xs font-medium text-ok">{c.free ? `${c.free} ${c.free === 1 ? "درس مجاني" : "دروس مجانية"}` : " "}</p>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
