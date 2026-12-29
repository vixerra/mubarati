"use client";

import { Building2, CalendarDays, ChevronDown, Clock, ExternalLink, Search, Users } from "lucide-react";
import { useMemo, useState } from "react";

import { daysLeft, fmtDate } from "~/lib/concours";
import { cn } from "~/lib/utils";
import type { AnnouncementItem } from "~/server/announcements";

const STEP = 20;
const unit = (d: number) => (d === 1 ? "يوم" : d <= 10 ? "أيام" : "يوما");
/** Arabic search: ignore hamza forms and taa marbuta */
const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");

/** Every open notice imported from emploi-public.ma, with a search box. */
export function AnnouncementList({ items }: { items: AnnouncementItem[] }) {
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(STEP);
  const rows = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return items;
    return items.filter((a) => {
      const hay = norm(`${a.title} ${a.organizer} ${a.grade} ${a.specialty} ${a.code}`);
      return words.every((w) => hay.includes(w));
    });
  }, [items, q]);

  return (
    <details id="all" className="group mt-12 scroll-mt-24 rounded-2xl border border-line bg-white">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-subtle text-muted"><Building2 className="size-5" /></span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold">إعلانات أخرى على بوابة التشغيل العمومي · {items.length}</span>
          <span className="block text-sm text-muted">إعلانات لم نُعدّ لها صفحة بعد، مع رابط الإعلان الرسمي.</span>
        </span>
        <ChevronDown className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-line p-4 sm:p-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <label className="relative w-full">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={q}
            onChange={(e) => { setQ(e.target.value); setShown(STEP); }}
            placeholder="مثلا: تقني، مهندس، الداخلية، مراكش"
            aria-label="بحث في الإعلانات"
            className="h-11 w-full rounded-xl border border-line bg-white ps-9 pe-3 text-sm outline-none focus:border-brand-600"
          />
        </label>
      </div>

      {rows.length ? (
        <ul className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line">
          {rows.slice(0, shown).map((a) => <Row key={a.id} a={a} />)}
        </ul>
      ) : (
        <p className="mt-4 rounded-2xl border border-dashed border-line p-8 text-center text-sm text-muted">لا يوجد إعلان مفتوح يطابق «{q}».</p>
      )}

      {rows.length > shown && (
        <div className="mt-4 text-center">
          <button type="button" onClick={() => setShown((n) => n + STEP)} className="inline-flex h-11 items-center rounded-xl border border-line bg-white px-5 text-sm font-medium hover:bg-subtle">
            عرض المزيد · {rows.length - shown}
          </button>
        </div>
      )}
      </div>
    </details>
  );
}

function Row({ a }: { a: AnnouncementItem }) {
  const d = a.deadline ? daysLeft(a.deadline) : null;
  return (
    <li className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-white">
          {a.logo ? (
            // eslint-disable-next-line @next/next/no-img-element -- logos are hosted by emploi-public.ma
            <img src={a.logo} alt="" loading="lazy" className="size-full object-contain p-1" />
          ) : (
            <Building2 className="size-5 text-muted" />
          )}
        </span>
        <div className="min-w-0">
          <p className="line-clamp-2 leading-snug font-semibold">{a.title}</p>
          <p className="mt-0.5 line-clamp-1 text-sm text-muted">{a.organizer}</p>
          {a.specialty && <p className="mt-0.5 line-clamp-1 text-sm text-muted">التخصص: {a.specialty}</p>}
          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {d !== null && (
              <span className={cn("inline-flex items-center gap-1 font-medium", d <= 3 ? "text-warn" : "text-ok")}>
                <Clock className="size-3.5" />
                {d === 0 ? "آخر يوم للترشيح" : `${d} ${unit(d)} لآخر أجل`}
                <span className="font-normal text-muted">({fmtDate(a.deadline!)})</span>
              </span>
            )}
            {a.examDate && <span className="inline-flex items-center gap-1 text-muted"><CalendarDays className="size-3.5" />الامتحان {fmtDate(a.examDate)}</span>}
            {a.posts > 0 && <span className="inline-flex items-center gap-1 text-muted"><Users className="size-3.5" />{a.posts} {a.posts === 1 ? "منصب" : a.posts <= 10 ? "مناصب" : "منصبا"}</span>}
          </p>
        </div>
      </div>
      <a
        href={a.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-line px-4 text-sm font-medium hover:bg-subtle"
      >
        الإعلان الرسمي <ExternalLink className="size-3.5" />
      </a>
    </li>
  );
}
