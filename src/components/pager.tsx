import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import { cn } from "~/lib/utils";

/** Page numbers to show: first, last, current ±1, with gaps ("…") in between. */
function pageList(page: number, pages: number): (number | "…")[] {
  const keep = new Set([1, pages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= pages));
  const out: (number | "…")[] = [];
  let prev = 0;
  for (const p of [...keep].sort((a, b) => a - b)) {
    if (p - prev > 1) out.push("…");
    out.push(p);
    prev = p;
  }
  return out;
}

/** Clamp a ?page= value and slice a list for it. */
export function paginate<T>(items: T[], rawPage: string | undefined, size: number) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const page = Math.min(pages, Math.max(1, Number.parseInt(rawPage ?? "1", 10) || 1));
  return { page, pages, items: items.slice((page - 1) * size, page * size), from: (page - 1) * size + 1, to: Math.min(page * size, items.length) };
}

/**
 * Server-rendered pagination (plain links, so it works without JavaScript and keeps other filters).
 * `href(p)` builds the URL of page p. Phones see « prev · 3 / 8 · next », larger screens see the numbers.
 */
export function Pager({ page, pages, href, total, from, to, noun = "عنصر" }: {
  page: number; pages: number; href: (p: number) => string; total?: number; from?: number; to?: number; noun?: string;
}) {
  if (pages <= 1) return null;
  const btn = "inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-xl px-3 text-sm font-medium transition-colors";
  return (
    <nav aria-label="الصفحات" className="mt-8 flex flex-col items-center gap-3">
      <div className="flex items-center gap-1.5">
        {page > 1 ? (
          <Link href={href(page - 1)} className={cn(btn, "bg-white ring-1 ring-line hover:bg-subtle")} rel="prev"><ChevronRight className="size-4" />السابق</Link>
        ) : (
          <span className={cn(btn, "bg-white text-muted/50 ring-1 ring-line")}><ChevronRight className="size-4" />السابق</span>
        )}

        <span className="px-2 text-sm text-muted tabular-nums sm:hidden">{page} / {pages}</span>
        <ul className="hidden items-center gap-1.5 sm:flex">
          {pageList(page, pages).map((p, i) => (
            <li key={i}>
              {p === "…" ? (
                <span className="px-1 text-muted">…</span>
              ) : (
                <Link href={href(p)} aria-current={p === page ? "page" : undefined} className={cn(btn, "tabular-nums", p === page ? "bg-brand-600 text-white" : "bg-white ring-1 ring-line hover:bg-subtle")}>{p}</Link>
              )}
            </li>
          ))}
        </ul>

        {page < pages ? (
          <Link href={href(page + 1)} className={cn(btn, "bg-white ring-1 ring-line hover:bg-subtle")} rel="next">التالي<ChevronLeft className="size-4" /></Link>
        ) : (
          <span className={cn(btn, "bg-white text-muted/50 ring-1 ring-line")}>التالي<ChevronLeft className="size-4" /></span>
        )}
      </div>
      {total != null && from != null && to != null && <p className="text-xs text-muted tabular-nums">{from}–{to} من {total} {noun}</p>}
    </nav>
  );
}
