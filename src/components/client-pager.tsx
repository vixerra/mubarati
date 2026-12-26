"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

/** Client-side paging for admin lists already loaded in full. The page is clamped when filters shrink the list. */
export function usePaged<T>(items: readonly T[] | undefined, size = 25) {
  const [raw, setPage] = useState(1);
  const all = items ?? [];
  const pages = Math.max(1, Math.ceil(all.length / size));
  const page = Math.min(raw, pages);
  return { page, pages, setPage, items: all.slice((page - 1) * size, page * size), from: (page - 1) * size + 1, to: Math.min(page * size, all.length), total: all.length };
}

export function ClientPager({ page, pages, setPage, from, to, total }: { page: number; pages: number; setPage: (p: number) => void; from: number; to: number; total: number }) {
  if (pages <= 1) return null;
  const btn = "inline-flex h-9 items-center gap-1 rounded-lg px-3 text-sm ring-1 ring-line transition-colors enabled:hover:bg-subtle disabled:opacity-40";
  return (
    <div className="mt-4 flex items-center justify-between gap-3 text-sm">
      <span className="text-muted tabular-nums">{from}–{to} من {total}</span>
      <div className="flex items-center gap-1.5">
        <button type="button" className={btn} disabled={page <= 1} onClick={() => setPage(page - 1)}><ChevronRight className="size-4" />السابق</button>
        <span className="px-2 tabular-nums text-muted">{page} / {pages}</span>
        <button type="button" className={btn} disabled={page >= pages} onClick={() => setPage(page + 1)}>التالي<ChevronLeft className="size-4" /></button>
      </div>
    </div>
  );
}
