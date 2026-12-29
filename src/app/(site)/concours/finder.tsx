"use client";

import { CalendarDays, ChevronLeft, Clock, Search, SlidersHorizontal, UserCheck, Users, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { hasProfile, useProfile, VerdictBadge } from "~/components/concours-client";
import { EligibilityWizard, ProfileSummary } from "~/components/eligibility-wizard";
import { MinistryMark } from "~/components/ministry-mark";
import { Badge, EmptyState } from "~/components/ui";
import { daysLeft, dayMonth, eligibility, splitTitle, type ConcoursStatus, type Profile, type Verdict } from "~/lib/concours";
import { cn } from "~/lib/utils";
import type { ConcoursItem } from "~/server/concours";

const TABS: { id: ConcoursStatus; label: string; hint: string }[] = [
  { id: "open", label: "الترشيح مفتوح", hint: "يمكنك الترشيح الآن" },
  { id: "upcoming", label: "امتحانات قادمة", hint: "انتهى الترشيح، الامتحان قريب" },
  { id: "past", label: "منتهية", hint: "" },
];

const unit = (d: number) => (d === 1 ? "يوم" : d <= 10 ? "أيام" : "يوما");
/** Arabic search: ignore hamza forms and taa marbuta */
const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
const specialtyOf = (c: ConcoursItem) => c.diplomas.replace(/^التخصص:\s*/, "").split("\n")[0]!.trim() || c.specialties.map((s) => s.name).join("، ");

export function ConcoursFinder({ items, initial, signedIn }: { items: ConcoursItem[]; initial: Profile | null; signedIn: boolean }) {
  const [profile, setProfile] = useProfile(initial, signedIn);
  const known = hasProfile(profile);
  const counts = useMemo(() => Object.fromEntries(TABS.map((t) => [t.id, items.filter((c) => c.status === t.id).length])) as Record<ConcoursStatus, number>, [items]);
  const [tab, setTab] = useState<ConcoursStatus>(counts.open ? "open" : "upcoming");
  const [ministry, setMinistry] = useState("");
  const [q, setQ] = useState("");
  const [onlyMine, setOnlyMine] = useState(false);
  const [wizard, setWizard] = useState(false);

  const ministries = useMemo(() => {
    const m = new Map<string, string>();
    items.forEach((c) => m.set(c.ministry.slug, c.ministry.shortName || c.ministry.name));
    return [...m];
  }, [items]);

  const words = norm(q).split(/\s+/).filter(Boolean);
  const rows = items
    .filter((c) => c.status === tab && (!ministry || c.ministry.slug === ministry))
    .filter((c) => !words.length || words.every((w) => norm(`${c.title} ${c.organizer} ${c.ministry.name} ${c.diplomas} ${c.specialties.map((s) => s.name).join(" ")}`).includes(w)))
    .map((c) => ({ c, v: eligibility(c, profile) }))
    .filter(({ v }) => !onlyMine || !known || v.ok !== "no");
  const matching = known ? items.filter((c) => c.status !== "past" && eligibility(c, profile).ok === "yes").length : 0;
  const groups = group(rows, tab);
  const filtered = !!(ministry || q || onlyMine);

  return (
    <>
      {/* Eligibility: one compact line, the wizard opens in place */}
      <section className="rounded-2xl border border-line bg-white p-4 sm:p-5">
        {wizard ? (
          <>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-brand-700">هل أنا مؤهل؟ · 3 أسئلة</p>
              <button type="button" onClick={() => setWizard(false)} aria-label="إغلاق" className="grid size-9 place-items-center rounded-lg text-muted hover:bg-subtle"><X className="size-5" /></button>
            </div>
            <EligibilityWizard profile={profile} onChange={setProfile} onDone={() => { setWizard(false); setOnlyMine(true); }} />
          </>
        ) : known ? (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl text-xl font-bold tabular-nums", matching ? "bg-ok-soft text-ok" : "bg-subtle text-muted")}>{matching}</span>
              <p className="font-semibold">{matching ? (matching === 1 ? "مباراة واحدة تناسب ملفك" : "مباريات تناسب ملفك") : "لا توجد الآن مباراة تناسب ملفك"}</p>
            </div>
            <div className="min-w-0 sm:ms-auto"><ProfileSummary profile={profile} onEdit={() => setWizard(true)} /></div>
          </div>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 sm:grid"><UserCheck className="size-6" /></span>
            <p className="flex-1"><b>هل أنا مؤهل؟</b> <span className="text-muted">أجب عن 3 أسئلة ونرتب لك المباريات حسب شهادتك.</span></p>
            <button type="button" onClick={() => setWizard(true)} className="h-11 shrink-0 rounded-xl bg-brand-600 px-5 font-semibold text-white hover:bg-brand-700">ابدأ الاختبار</button>
          </div>
        )}
      </section>

      {/* Status */}
      <div role="tablist" className="mt-8 grid grid-cols-3 gap-1 rounded-2xl bg-subtle p-1 sm:inline-grid sm:w-auto">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn("flex min-h-11 flex-col items-center justify-center rounded-xl px-3 py-1.5 text-sm font-semibold transition-colors sm:flex-row sm:gap-1.5 sm:px-5", tab === t.id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink")}
          >
            {t.label}
            <span className={cn("text-xs tabular-nums", tab === t.id ? "text-brand-600" : "text-muted")}>{counts[t.id]}</span>
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث: تقني، مهندس، معلوميات، الداخلية…" aria-label="بحث في المباريات"
            className="h-11 w-full rounded-xl border border-line bg-white ps-9 pe-3 text-sm outline-none focus:border-brand-600" />
        </label>
        <div className="flex gap-2">
          {ministries.length > 1 && (
            <select value={ministry} onChange={(e) => setMinistry(e.target.value)} aria-label="الوزارة" className="h-11 min-w-0 flex-1 rounded-xl border border-line bg-white px-3 text-sm sm:w-52 sm:flex-none">
              <option value="">كل الإدارات</option>
              {ministries.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
            </select>
          )}
          <button
            type="button"
            onClick={() => (known ? setOnlyMine((v) => !v) : setWizard(true))}
            aria-pressed={onlyMine}
            className={cn("inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-4 text-sm font-semibold transition-colors", onlyMine ? "bg-ok text-white" : "border border-line bg-white text-ink hover:bg-subtle")}
          >
            <SlidersHorizontal className="size-4" />تناسبني
          </button>
        </div>
      </div>

      <p className="mt-4 text-sm text-muted">
        {rows.length} {rows.length === 1 ? "مباراة" : "مباريات"}{TABS.find((t) => t.id === tab)!.hint && ` · ${TABS.find((t) => t.id === tab)!.hint}`}
        {filtered && (
          <button type="button" onClick={() => { setQ(""); setMinistry(""); setOnlyMine(false); }} className="ms-2 font-semibold text-brand-600 hover:underline">مسح الفلاتر</button>
        )}
      </p>

      {/* List, grouped */}
      <div className="mt-3 space-y-8">
        {groups.map((g) => (
          <section key={g.label}>
            <h2 className={cn("mb-2 flex items-center gap-2 text-sm font-bold", g.urgent ? "text-warn" : "text-ink")}>
              {g.urgent && <Clock className="size-4" />}{g.label}
              <span className="font-normal text-muted">· {g.rows.length}</span>
            </h2>
            <ul className="space-y-2.5">
              {g.rows.map(({ c, v }) => <Row key={c.id} c={c} verdict={known ? v : null} />)}
            </ul>
          </section>
        ))}
      </div>
      {!rows.length && (
        <div className="mt-4">
          <EmptyState title={filtered ? "لا توجد مباراة تطابق البحث" : tab === "open" ? "لا توجد مباراة مفتوحة للترشيح حاليا" : "لا توجد مباريات هنا"} text="انضم لمجموعة واتساب لتصلك الإعلانات الجديدة." />
        </div>
      )}
    </>
  );
}

type R = { c: ConcoursItem; v: Verdict };

/** Open: by how soon applications close. Upcoming: by exam month. Past: one list. */
function group(rows: R[], tab: ConcoursStatus) {
  const out: { label: string; urgent?: boolean; rows: R[] }[] = [];
  const add = (label: string, r: R, urgent?: boolean) => {
    const g = out.find((x) => x.label === label);
    if (g) g.rows.push(r);
    else out.push({ label, urgent, rows: [r] });
  };
  for (const r of rows) {
    if (tab === "open") {
      const d = r.c.deadline ? daysLeft(r.c.deadline) : null;
      if (d === null) add("بدون تاريخ محدد", r);
      else if (d <= 7) add("ينتهي الترشيح هذا الأسبوع", r, true);
      else if (d <= 31) add("ينتهي الترشيح هذا الشهر", r);
      else add("لاحقا", r);
    } else if (tab === "upcoming") {
      if (!r.c.examDate) add("تاريخ الامتحان لم يحدد بعد", r);
      else {
        const dm = dayMonth(r.c.examDate);
        add(`امتحانات ${dm.month} ${dm.year}`, r);
      }
    } else add("مباريات منتهية", r);
  }
  // Keep "no date" groups last
  return out.sort((a, b) => Number(a.label.startsWith("بدون") || a.label.startsWith("تاريخ")) - Number(b.label.startsWith("بدون") || b.label.startsWith("تاريخ")));
}

function Row({ c, verdict }: { c: ConcoursItem; verdict: Verdict | null }) {
  const { name, scale } = splitTitle(c.title);
  const date = c.status === "open" ? c.deadline : c.examDate;
  const dm = date ? dayMonth(date) : null;
  const d = date ? daysLeft(date) : null;
  const spec = specialtyOf(c);

  return (
    <li>
      <Link href={`/concours/${c.slug}`} className={cn("lift group flex items-stretch gap-3 rounded-2xl border border-line bg-white p-3 sm:gap-4 sm:p-4", c.status === "past" && "opacity-75")}>
        {/* Date tile: deadline when open, exam date otherwise */}
        <div className={cn("flex w-16 shrink-0 flex-col items-center justify-center rounded-xl py-2 text-center sm:w-20", c.status === "open" ? (d !== null && d <= 7 ? "bg-warn-soft text-warn" : "bg-ok-soft text-ok") : c.status === "upcoming" ? "bg-brand-50 text-brand-700" : "bg-subtle text-muted")}>
          <span className="text-[11px] leading-tight font-medium">{c.status === "open" ? "آخر أجل" : "الامتحان"}</span>
          {dm ? (
            <>
              <span className="text-2xl leading-none font-bold tabular-nums sm:text-3xl">{dm.day}</span>
              <span className="text-xs font-medium">{dm.month}</span>
            </>
          ) : (
            <span className="mt-1 text-xs">—</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-xs text-muted">
            <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="sm" tone="soft" className="!size-5 !rounded-md !p-0.5" />
            <span className="truncate">{c.organizer || c.ministry.name}</span>
          </p>
          <h3 className="mt-1 leading-snug font-bold group-hover:text-brand-600">{name}</h3>
          {spec && <p className="mt-0.5 line-clamp-1 text-sm text-muted">{spec}</p>}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {c.status === "open" && d !== null && (
              <Badge tone={d <= 7 ? "warn" : "ok"}>{d === 0 ? "آخر يوم" : `${d} ${unit(d)} متبقية`}</Badge>
            )}
            {c.status === "upcoming" && d !== null && <Badge tone="brand"><CalendarDays className="size-3.5" />{d === 0 ? "اليوم" : `بعد ${d} ${unit(d)}`}</Badge>}
            {c.posts > 0 && <Badge><Users className="size-3.5" />{c.posts} {c.posts === 1 ? "منصب" : c.posts <= 10 ? "مناصب" : "منصبا"}</Badge>}
            {scale && <Badge>{scale}</Badge>}
            {verdict && <VerdictBadge verdict={verdict} />}
          </div>
        </div>

        <ChevronLeft className="hidden size-5 shrink-0 self-center text-muted transition-transform group-hover:-translate-x-0.5 sm:block" />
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
