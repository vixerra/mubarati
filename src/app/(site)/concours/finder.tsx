"use client";

import { CalendarDays, ChevronLeft, Clock, Search, UserCheck, Users, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { hasProfile, useProfile, VerdictBadge } from "~/components/concours-client";
import { EligibilityWizard, ProfileSummary } from "~/components/eligibility-wizard";
import { MinistryMark } from "~/components/ministry-mark";
import { Badge, EmptyState } from "~/components/ui";
import { daysLeft, eligibility, fmtDate, splitTitle, type Profile, type Verdict } from "~/lib/concours";
import { cn } from "~/lib/utils";
import type { ConcoursItem } from "~/server/concours";

type Filter = "open" | "upcoming" | "all";
const FILTERS: { id: Filter; label: string }[] = [
  { id: "open", label: "مفتوحة الآن" },
  { id: "upcoming", label: "امتحانات قريبة" },
  { id: "all", label: "الكل" },
];

const unit = (d: number) => (d === 1 ? "يوم" : d <= 10 ? "أيام" : "يوما");
/** "يوم واحد", "يومين", "5 أيام", "13 يوما" */
const span = (d: number) => (d === 1 ? "يوم واحد" : d === 2 ? "يومين" : `${d} ${unit(d)}`);
/** Arabic search: ignore hamza forms and taa marbuta */
const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
const specialtyOf = (c: ConcoursItem) => c.diplomas.replace(/^التخصص:\s*/, "").split("\n")[0]!.trim() || c.specialties.map((s) => s.name).join("، ");
const when = (c: ConcoursItem) => new Date((c.status === "open" ? c.deadline : c.examDate) ?? "9999-12-31").getTime();

export function ConcoursFinder({ items, initial, signedIn }: { items: ConcoursItem[]; initial: Profile | null; signedIn: boolean }) {
  const [profile, setProfile] = useProfile(initial, signedIn);
  const known = hasProfile(profile);
  const live = items.filter((c) => c.status !== "past");
  const counts = { open: live.filter((c) => c.status === "open").length, upcoming: live.filter((c) => c.status === "upcoming").length, all: live.length };
  const [filter, setFilter] = useState<Filter>(counts.open ? "open" : "all");
  const [q, setQ] = useState("");
  const [onlyMine, setOnlyMine] = useState(false);
  const [wizard, setWizard] = useState(false);
  const [showPast, setShowPast] = useState(false);

  const words = norm(q).split(/\s+/).filter(Boolean);
  const match = (c: ConcoursItem) => !words.length || words.every((w) => norm(`${c.title} ${c.organizer} ${c.ministry.name} ${c.diplomas} ${c.specialties.map((s) => s.name).join(" ")}`).includes(w));
  const rows = live
    .filter((c) => filter === "all" || c.status === filter)
    .filter(match)
    .map((c) => ({ c, v: eligibility(c, profile) }))
    .filter(({ v }) => !onlyMine || !known || v.ok !== "no");
  const past = items.filter((c) => c.status === "past").filter(match);
  const matching = known ? live.filter((c) => eligibility(c, profile).ok === "yes").length : 0;
  const filtered = !!(q || onlyMine);

  return (
    <>
      {/* Three simple filters */}
      <div role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl bg-subtle p-1 sm:max-w-lg">
        {FILTERS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={filter === t.id}
            onClick={() => setFilter(t.id)}
            className={cn("flex min-h-12 flex-col items-center justify-center rounded-xl px-1 py-1 text-sm font-semibold whitespace-nowrap transition-colors sm:flex-row sm:gap-1.5 sm:text-[15px]", filter === t.id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink")}
          >
            {t.label}
            <span className={cn("text-xs leading-4 tabular-nums", filter === t.id ? "text-brand-600" : "text-muted")}>{counts[t.id]}</span>
          </button>
        ))}
      </div>

      <label className="relative mt-3 block">
        <Search className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث: وزارة، درجة، تخصص…" aria-label="بحث في المباريات"
          className="h-12 w-full rounded-2xl border border-line bg-white ps-11 pe-4 text-[15px] outline-none focus:border-brand-600" />
      </label>

      {/* Eligibility: secondary, one line */}
      <div className={cn("mt-3", (wizard || known) && "rounded-2xl border border-line bg-white p-3 sm:p-4")}>
        {wizard ? (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-brand-700">هل يمكنني الترشح؟ · 3 أسئلة</p>
              <button type="button" onClick={() => setWizard(false)} aria-label="إغلاق" className="grid size-9 place-items-center rounded-lg text-muted hover:bg-subtle"><X className="size-5" /></button>
            </div>
            <EligibilityWizard profile={profile} onChange={setProfile} onDone={() => { setWizard(false); setOnlyMine(true); }} />
          </>
        ) : known ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl text-lg font-bold tabular-nums", matching ? "bg-ok-soft text-ok" : "bg-subtle text-muted")}>{matching}</span>
            <p className="min-w-0 flex-1 font-semibold">{matching ? (matching === 1 ? "مباراة واحدة تناسب ملفك" : "مباريات تناسب ملفك") : "لا توجد الآن مباراة تناسب ملفك"}</p>
            <button type="button" onClick={() => setOnlyMine((v) => !v)} aria-pressed={onlyMine} className={cn("h-10 rounded-xl px-4 text-sm font-semibold", onlyMine ? "bg-ok text-white" : "border border-line hover:bg-subtle")}>{onlyMine ? "كل المباريات" : "اعرض ما يناسبني"}</button>
            <div className="w-full"><ProfileSummary profile={profile} onEdit={() => setWizard(true)} /></div>
          </div>
        ) : (
          <button type="button" onClick={() => setWizard(true)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:underline">
            <UserCheck className="size-4" />هل يمكنني الترشح؟ اعرف في 3 أسئلة
          </button>
        )}
      </div>

      {filtered && (
        <p className="mt-4 text-sm text-muted">
          {rows.length} {rows.length === 1 ? "مباراة" : "مباريات"}
          <button type="button" onClick={() => { setQ(""); setOnlyMine(false); }} className="ms-2 font-semibold text-brand-600 hover:underline">مسح البحث</button>
        </p>
      )}

      {/* One list, nearest date first */}
      {rows.length > 0 && (
        <ul className="mt-6 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {[...rows].sort((x, y) => when(x.c) - when(y.c)).map(({ c, v }) => <Card key={c.id} c={c} verdict={known ? v : null} />)}
        </ul>
      )}
      {!rows.length && (
        <div className="mt-4">
          <EmptyState title={filtered ? "لا توجد مباراة تطابق البحث" : filter === "open" ? "لا توجد مباراة مفتوحة للترشيح حاليا" : "لا توجد مباريات هنا"} text="انضم لمجموعة واتساب لتصلك الإعلانات الجديدة." />
        </div>
      )}

      {past.length > 0 && (
        <div className="mt-10">
          <button type="button" onClick={() => setShowPast((v) => !v)} aria-expanded={showPast} className="h-11 rounded-xl border border-line bg-white px-4 text-sm font-semibold text-muted hover:text-ink">
            {showPast ? "إخفاء المباريات المنتهية" : `المباريات المنتهية (${past.length})`}
          </button>
          {showPast && <ul className="mt-3 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">{past.map((c) => <Card key={c.id} c={c} verdict={null} />)}</ul>}
        </div>
      )}
    </>
  );
}

type R = { c: ConcoursItem; v: Verdict };


function Card({ c, verdict }: { c: ConcoursItem; verdict: Verdict | null }) {
  const { name, scale } = splitTitle(c.title);
  const spec = specialtyOf(c);
  const dl = c.deadline ? daysLeft(c.deadline) : null;
  const ex = c.examDate ? daysLeft(c.examDate) : null;
  // One short line: what matters now, in one colour
  const status =
    c.status === "open"
      ? { text: dl === null ? "الترشيح مفتوح" : dl === 0 ? "آخر يوم للترشيح" : `باقي ${span(dl)} للترشيح`, cls: dl !== null && dl <= 7 ? "text-warn" : "text-ok", dot: dl !== null && dl <= 7 ? "bg-warn" : "bg-ok" }
      : c.status === "upcoming"
        ? { text: ex === null ? "الامتحان قريبا" : ex === 0 ? "الامتحان اليوم" : `الامتحان بعد ${span(ex)}`, cls: "text-brand-700", dot: "bg-brand-600" }
        : { text: "منتهية", cls: "text-muted", dot: "bg-muted" };
  const date = c.status === "open" ? (c.deadline ? `آخر أجل ${fmtDate(c.deadline)}` : "") : c.examDate ? `يوم ${fmtDate(c.examDate)}` : "";
  // The exam date is also given while applications are open, and the number of posts in every case
  const exam = c.status === "open" && c.examDate ? `الامتحان ${fmtDate(c.examDate)}` : "";
  const posts = c.posts > 0 ? `${c.posts} ${c.posts === 1 ? "منصب" : c.posts <= 10 ? "مناصب" : "منصبا"}` : "";

  return (
    <li>
      <Link href={`/concours/${c.slug}`} className={cn("flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-subtle", c.status === "past" && "opacity-70")}>
        <div className="min-w-0 flex-1">
          <p className="leading-snug font-semibold">{name}{scale && <span className="font-normal text-muted"> · {scale}</span>}</p>
          {spec && <p className="mt-0.5 line-clamp-1 text-sm text-ink/80">{spec}</p>}
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted">
            <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="sm" tone="soft" className="!size-5 !rounded-md !p-0.5" />
            <span className="truncate">{c.ministry.shortName || c.ministry.name}</span>
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <span className={cn("inline-flex items-center gap-1.5 font-medium", status.cls)}><span className={cn("size-2 rounded-full", status.dot)} />{status.text}</span>
            {date && <span className="text-muted">· {date}</span>}
            {exam && <span className="text-muted">· {exam}</span>}
            {posts && <span className="text-muted">· {posts}</span>}
            {verdict && <VerdictBadge verdict={verdict} />}
          </p>
        </div>
        <ChevronLeft className="size-5 shrink-0 text-muted" />
      </Link>
    </li>
  );
}

export function StatusLine({ c }: { c: Pick<ConcoursItem, "status" | "deadline" | "examDate"> }) {
  if (c.status === "open" && c.deadline) {
    const d = daysLeft(c.deadline);
    return (
      <Badge tone={d <= 7 ? "warn" : "ok"}>
        <Clock className="size-3.5" />
        {d === 0 ? "آخر يوم للترشيح" : `${d} ${unit(d)} لآخر أجل للترشيح`}
      </Badge>
    );
  }
  if (c.status === "upcoming") {
    if (!c.examDate) return <Badge tone="brand">الامتحان قريبا</Badge>;
    const d = daysLeft(c.examDate);
    return <Badge tone="brand"><CalendarDays className="size-3.5" />{d === 0 ? "الامتحان اليوم" : `الامتحان بعد ${d} ${unit(d)}`}</Badge>;
  }
  return <Badge>انتهت</Badge>;
}
