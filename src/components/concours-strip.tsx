import { ArrowLeft, CalendarDays } from "lucide-react";
import Link from "next/link";

import { MinistryMark } from "~/components/ministry-mark";
import { daysLeft, fmtDate } from "~/lib/concours";
import { cn } from "~/lib/utils";
import type { ConcoursItem } from "~/server/concours";

const unit = (d: number) => (d === 1 ? "يوم" : d <= 10 ? "أيام" : "يوما");

/** Countdown line: deadline when applications are open, else the exam date. */
export function countdown(c: Pick<ConcoursItem, "status" | "deadline" | "examDate">) {
  if (c.status === "open" && c.deadline) {
    const d = daysLeft(c.deadline);
    return { urgent: d <= 7, text: d === 0 ? "آخر يوم للترشيح" : `آخر أجل للترشيح بعد ${d} ${unit(d)}`, date: fmtDate(c.deadline) };
  }
  if (c.examDate) {
    const d = daysLeft(c.examDate);
    return { urgent: d <= 7, text: d === 0 ? "الامتحان اليوم" : `الامتحان بعد ${d} ${unit(d)}`, date: fmtDate(c.examDate) };
  }
  return { urgent: false, text: "الامتحان قريبا", date: "" };
}

/** Compact list of notices (landing page, specialty page, dashboard). */
export function ConcoursRows({ items, className }: { items: ConcoursItem[]; className?: string }) {
  return (
    <ul className={cn("divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white", className)}>
      {items.map((c) => {
        const cd = countdown(c);
        return (
          <li key={c.id}>
            <Link href={`/concours/${c.slug}`} className="group flex items-center gap-3 p-4 transition-colors hover:bg-subtle">
              <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="sm" />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 leading-snug font-semibold">{c.title}</span>
                <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className={cn("inline-flex items-center gap-1 font-medium", cd.urgent ? "text-warn" : "text-brand-600")}>
                    <CalendarDays className="size-3.5" />{cd.text}
                  </span>
                  {cd.date && <span className="text-muted">{cd.date}</span>}
                  {c.posts > 0 && <span className="text-muted">· {c.posts} {c.posts === 1 ? "منصب" : c.posts <= 10 ? "مناصب" : "منصبا"}</span>}
                </span>
              </span>
              <ArrowLeft className="size-4 shrink-0 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-brand-600" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
