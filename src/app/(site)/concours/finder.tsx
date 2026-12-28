"use client";

import { ArrowLeft, CalendarDays, Clock, UserCheck, Users } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { hasProfile, useProfile, VerdictBadge } from "~/components/concours-client";
import { EligibilityWizard, ProfileSummary } from "~/components/eligibility-wizard";
import { MinistryMark } from "~/components/ministry-mark";
import { Badge, EmptyState } from "~/components/ui";
import { daysLeft, eligibility, fmtDate, type ConcoursStatus, type Profile } from "~/lib/concours";
import { cn } from "~/lib/utils";
import type { ConcoursItem } from "~/server/concours";

const TABS: { id: ConcoursStatus; label: string }[] = [
  { id: "open", label: "الترشيح مفتوح" },
  { id: "upcoming", label: "امتحانات قادمة" },
  { id: "past", label: "منتهية" },
];

export function ConcoursFinder({ items, initial, signedIn }: { items: ConcoursItem[]; initial: Profile | null; signedIn: boolean }) {
  const [profile, setProfile] = useProfile(initial, signedIn);
  const counts = useMemo(() => Object.fromEntries(TABS.map((t) => [t.id, items.filter((c) => c.status === t.id).length])) as Record<ConcoursStatus, number>, [items]);
  const [tab, setTab] = useState<ConcoursStatus>(counts.open ? "open" : "upcoming");
  const [onlyMine, setOnlyMine] = useState(false);
  const [ministry, setMinistry] = useState("");
  const known = hasProfile(profile);
  const [wizard, setWizard] = useState(false);

  const ministries = useMemo(() => {
    const m = new Map<string, string>();
    items.forEach((c) => m.set(c.ministry.slug, c.ministry.shortName || c.ministry.name));
    return [...m];
  }, [items]);

  const rows = items
    .filter((c) => c.status === tab && (!ministry || c.ministry.slug === ministry))
    .map((c) => ({ c, v: eligibility(c, profile) }))
    .filter(({ v }) => !onlyMine || !known || v.ok !== "no")
    // When a profile is set, matching notices first (keeps date order otherwise)
    .sort((a, b) => (known ? rank(a.v.ok) - rank(b.v.ok) : 0));
  const matching = known ? items.filter((c) => c.status !== "past" && eligibility(c, profile).ok === "yes").length : 0;

  return (
    <>
      <section className="rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:p-7">
        {wizard ? (
          <>
            <p className="text-sm font-medium text-brand-700">اختبار الأهلية · 3 أسئلة فقط</p>
            <EligibilityWizard profile={profile} onChange={setProfile} onDone={() => { setWizard(false); setOnlyMine(true); }} />
          </>
        ) : !known ? (
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600"><UserCheck className="size-7" /></span>
            <div className="flex-1">
              <h2 className="text-xl font-bold">هل أنا مؤهل؟</h2>
              <p className="mt-1 text-muted">أجب عن 3 أسئلة بسيطة، ونريك المباريات التي يمكنك اجتيازها.</p>
            </div>
            <button type="button" onClick={() => setWizard(true)} className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-7 text-lg font-semibold text-white transition active:scale-[0.98] hover:bg-brand-700 sm:w-auto">
              ابدأ الاختبار <ArrowLeft className="size-5" />
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-4">
              <span className={cn("grid size-16 shrink-0 place-items-center rounded-2xl text-3xl font-bold tabular-nums", matching ? "bg-ok-soft text-ok" : "bg-subtle text-muted")}>{matching}</span>
              <div>
                <h2 className="text-xl font-bold">{matching ? (matching === 1 ? "مباراة واحدة تناسبك" : "مباريات تناسبك") : "لا توجد الآن مباراة تناسبك"}</h2>
                <p className="mt-0.5 text-muted">{matching ? "مفتوحة للترشيح أو امتحانها قريب." : "تابع الصفحة: تضاف مباريات جديدة كل أسبوع."}</p>
              </div>
            </div>
            <div className="mt-4 rounded-2xl bg-subtle p-3"><ProfileSummary profile={profile} onEdit={() => setWizard(true)} /></div>
            <label className="mt-3 inline-flex min-h-11 cursor-pointer items-center gap-2.5 font-medium">
              <input type="checkbox" className="size-5 accent-[var(--color-brand-600)]" checked={onlyMine} onChange={(e) => setOnlyMine(e.target.checked)} />
              أظهر فقط المباريات التي تناسبني
            </label>
          </div>
        )}
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <div role="tablist" className="flex gap-1 overflow-x-auto rounded-xl bg-subtle p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn("min-h-10 shrink-0 rounded-lg px-4 text-sm font-medium transition-colors", tab === t.id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink")}
            >
              {t.label} <span className="text-muted">· {counts[t.id]}</span>
            </button>
          ))}
        </div>
        {ministries.length > 1 && (
          <select value={ministry} onChange={(e) => setMinistry(e.target.value)} aria-label="الوزارة" className="h-11 rounded-xl border border-line bg-white px-3 text-sm">
            <option value="">كل الوزارات</option>
            {ministries.map(([slug, name]) => <option key={slug} value={slug}>{name}</option>)}
          </select>
        )}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {rows.map(({ c, v }) => <ConcoursCard key={c.id} c={c} verdict={known ? v : null} />)}
      </div>
      {!rows.length && (
        <div className="mt-4">
          <EmptyState title={tab === "open" ? "لا توجد مباراة مفتوحة للترشيح حاليا" : "لا توجد مباريات هنا"} text="تابع تخصصك من لوحتك، وانضم لمجموعة واتساب لتصلك الإعلانات الجديدة." />
        </div>
      )}
    </>
  );
}

const rank = (ok: "yes" | "check" | "no") => (ok === "yes" ? 0 : ok === "check" ? 1 : 2);

export function StatusLine({ c }: { c: Pick<ConcoursItem, "status" | "deadline" | "examDate"> }) {
  if (c.status === "open" && c.deadline) {
    const d = daysLeft(c.deadline);
    return (
      <Badge tone={d <= 7 ? "warn" : "ok"}>
        <Clock className="size-3.5" />
        {d === 0 ? "آخر يوم للترشيح" : `${d} ${d === 1 ? "يوم" : d <= 10 ? "أيام" : "يوما"} لآخر أجل للترشيح`}
      </Badge>
    );
  }
  if (c.status === "upcoming") {
    if (!c.examDate) return <Badge tone="brand">الامتحان قريبا</Badge>;
    const d = daysLeft(c.examDate);
    return <Badge tone="brand"><CalendarDays className="size-3.5" />{d === 0 ? "الامتحان اليوم" : `الامتحان بعد ${d} ${d === 1 ? "يوم" : d <= 10 ? "أيام" : "يوما"}`}</Badge>;
  }
  return <Badge>انتهت</Badge>;
}

function ConcoursCard({ c, verdict }: { c: ConcoursItem; verdict: ReturnType<typeof eligibility> | null }) {
  const first = c.specialties[0];
  return (
    <article className={cn("flex flex-col rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-[var(--shadow-pop)]", c.status === "past" && "opacity-80")}>
      <div className="flex items-start gap-3">
        <MinistryMark logo={c.ministry.logo} icon={c.ministry.icon} name={c.ministry.name} size="md" />
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted">{c.organizer || c.ministry.name}</p>
          <h3 className="mt-0.5 leading-snug font-bold">
            <Link href={`/concours/${c.slug}`} className="hover:text-brand-600">{c.title}</Link>
          </h3>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <StatusLine c={c} />
        {verdict && <VerdictBadge verdict={verdict} />}
        {c.posts > 0 && <Badge><Users className="size-3.5" />{c.posts} {c.posts === 1 ? "منصب" : c.posts <= 10 ? "مناصب" : "منصبا"}</Badge>}
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div><dt className="text-muted">آخر أجل للترشيح</dt><dd className="font-medium">{c.deadline ? fmtDate(c.deadline) : "انظر الإعلان"}</dd></div>
        <div><dt className="text-muted">الامتحان الكتابي</dt><dd className="font-medium">{c.examDate ? fmtDate(c.examDate) : "لم يحدد بعد"}</dd></div>
      </dl>

      {!!c.specialties.length && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {c.specialties.slice(0, 4).map((s) => <span key={s.id} className="rounded-md bg-subtle px-2 py-0.5 text-xs text-muted">{s.name}</span>)}
          {c.specialties.length > 4 && <span className="rounded-md px-1 py-0.5 text-xs text-muted">+{c.specialties.length - 4}</span>}
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        <Link href={`/concours/${c.slug}`} className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-line px-4 text-sm font-medium hover:bg-subtle">
          الشروط والوثائق
        </Link>
        {first && c.status !== "past" && (
          <Link href={c.specialties.length === 1 ? `/tracks/${first.slug}` : `/concours/${c.slug}#prepare`} className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand-600 px-4 text-sm font-medium text-white hover:bg-brand-700">
            ابدأ التحضير <ArrowLeft className="size-4" />
          </Link>
        )}
      </div>
    </article>
  );
}
