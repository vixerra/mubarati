"use client";

import { Bell, BellRing, Check, CheckCircle2, CircleHelp, Share2, XCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { Button, Field, Input, Select } from "~/components/ui";
import { eligibility, FIELDS, LEVELS, type Profile, type Verdict } from "~/lib/concours";
import { cn } from "~/lib/utils";
import { api } from "~/trpc/react";
import { EligibilityWizard, ProfileSummary } from "~/components/eligibility-wizard";

const KEY = "mb-elig";
const EMPTY: Profile = { level: "", field: "", birthYear: null };
export const hasProfile = (p: Profile) => !!(p.level || p.field || p.birthYear);

/**
 * Eligibility profile: from the account when signed in, else from this browser.
 * Changes are kept in the browser and, when signed in, saved to the account.
 */
export function useProfile(initial: Profile | null, signedIn: boolean) {
  const [profile, setProfile] = useState<Profile>(initial ?? EMPTY);
  const save = api.concours.saveProfile.useMutation();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (initial && hasProfile(initial)) return;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setProfile({ ...EMPTY, ...(JSON.parse(raw) as Partial<Profile>) });
    } catch {}
  }, [initial]);

  const update = (p: Profile) => {
    setProfile(p);
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
    if (signedIn) {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => save.mutate({ level: p.level, field: p.field, birthYear: p.birthYear }), 800);
    }
  };
  return [profile, update] as const;
}

export function ProfileForm({ profile, onChange, compact }: { profile: Profile; onChange: (p: Profile) => void; compact?: boolean }) {
  const year = new Date().getFullYear();
  return (
    <div className={cn("grid gap-3", compact ? "sm:grid-cols-3" : "sm:grid-cols-[1.3fr_1.3fr_0.8fr]")}>
      <Field label="أعلى شهادة عندك">
        <Select value={profile.level} onChange={(e) => onChange({ ...profile, level: e.target.value })}>
          <option value="">اختر الشهادة</option>
          {LEVELS.map((l) => <option key={l.key} value={l.key}>{l.label}</option>)}
        </Select>
      </Field>
      <Field label="مجال التكوين">
        <Select value={profile.field} onChange={(e) => onChange({ ...profile, field: e.target.value })}>
          <option value="">اختر المجال</option>
          {FIELDS.map((f) => <option key={f.key} value={f.key}>{f.label}</option>)}
        </Select>
      </Field>
      <Field label="سنة الازدياد">
        <Input
          type="number"
          inputMode="numeric"
          dir="ltr"
          min={year - 70}
          max={year - 15}
          placeholder="1998"
          value={profile.birthYear ?? ""}
          onChange={(e) => {
            const n = Number(e.target.value);
            onChange({ ...profile, birthYear: e.target.value && n >= year - 70 && n <= year - 15 ? n : null });
          }}
        />
      </Field>
    </div>
  );
}

export function VerdictBadge({ verdict, className }: { verdict: Verdict; className?: string }) {
  const map = {
    yes: { Icon: CheckCircle2, text: "تناسبك", cls: "bg-ok-soft text-ok" },
    no: { Icon: XCircle, text: "لا تناسب ملفك", cls: "bg-bad-soft text-bad" },
    check: { Icon: CircleHelp, text: "تحقق من الشروط", cls: "bg-subtle text-muted" },
  } as const;
  const { Icon, text, cls } = map[verdict.ok];
  return (
    <span title={verdict.reasons.join(" · ") || undefined} className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", cls, className)}>
      <Icon className="size-3.5" />{text}
    </span>
  );
}

/** Eligibility check for one notice (detail page). */
export function EligibilityCheck({ concours, initial, signedIn }: {
  concours: Parameters<typeof eligibility>[0];
  initial: Profile | null;
  signedIn: boolean;
}) {
  const [profile, setProfile] = useProfile(initial, signedIn);
  const [editing, setEditing] = useState(false);
  const known = hasProfile(profile);
  const v = eligibility(concours, profile);
  const tone = v.ok === "yes" ? "border-ok/30 bg-ok-soft" : v.ok === "no" ? "border-bad/30 bg-bad-soft" : "border-line bg-subtle";

  return (
    <div className={cn("rounded-3xl border p-5 sm:p-6", known && !editing ? tone : "border-line bg-white")}>
      {editing ? (
        <>
          <p className="text-sm font-medium text-brand-700">هل تناسبك هذه المباراة؟ · 3 أسئلة</p>
          <EligibilityWizard profile={profile} onChange={setProfile} onDone={() => setEditing(false)} />
        </>
      ) : !known ? (
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600"><CircleHelp className="size-6" /></span>
          <div className="flex-1">
            <p className="text-lg font-bold">هل تناسبك هذه المباراة؟</p>
            <p className="mt-0.5 text-muted">أجب عن 3 أسئلة بسيطة لتعرف ذلك فورا.</p>
          </div>
          <Button size="lg" className="w-full sm:w-auto" onClick={() => setEditing(true)}>ابدأ</Button>
        </div>
      ) : (
        <>
          <div className="flex items-start gap-3">
            {v.ok === "yes" ? <CheckCircle2 className="mt-0.5 size-7 shrink-0 text-ok" /> : v.ok === "no" ? <XCircle className="mt-0.5 size-7 shrink-0 text-bad" /> : <CircleHelp className="mt-0.5 size-7 shrink-0 text-muted" />}
            <div>
              <p className="text-lg font-bold">{v.ok === "yes" ? "نعم، هذه المباراة تناسبك" : v.ok === "no" ? "هذه المباراة لا تناسب ملفك" : "تحقق من الشروط في الإعلان"}</p>
              <p className="mt-0.5">{v.ok === "yes" ? "حسب أجوبتك، يستوفي ملفك الشروط الأساسية." : v.ok === "no" ? v.reasons.join(" · ") : "بعض الشروط غير محددة، قارن ملفك بالإعلان الرسمي."}</p>
            </div>
          </div>
          <div className="mt-4"><ProfileSummary profile={profile} onEdit={() => setEditing(true)} /></div>
        </>
      )}
      <p className="mt-4 text-xs text-muted">تحقق تقريبي: الشروط الدقيقة موجودة في الإعلان الرسمي.</p>
    </div>
  );
}

export function FollowButton({ id, following: initial, signedIn, className }: { id: string; following: boolean; signedIn: boolean; className?: string }) {
  const router = useRouter();
  const [following, setFollowing] = useState(initial);
  const toggle = api.concours.toggleFollow.useMutation({
    onSuccess: (r) => {
      setFollowing(r.following);
      toast.success(r.following ? "ستجد هذه المباراة في لوحتك مع العد التنازلي" : "أزيلت من المباريات التي تتابعها");
      router.refresh();
    },
    onError: () => toast.error("حدث خطأ، أعد المحاولة"),
  });
  if (!signedIn) {
    return (
      <Link href="/register" className={cn("inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-[15px] font-medium hover:bg-subtle", className)}>
        <Bell className="size-4" />تابع هذه المباراة
      </Link>
    );
  }
  return (
    <Button variant={following ? "secondary" : "outline"} className={className} disabled={toggle.isPending} onClick={() => toggle.mutate({ id })}>
      {following ? <><BellRing className="size-4 text-brand-600" />تتابعها</> : <><Bell className="size-4" />تابع هذه المباراة</>}
    </Button>
  );
}

export function WhatsAppShare({ text, className }: { text: string; className?: string }) {
  return (
    <a
      href={`https://wa.me/?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-white px-4 text-[15px] font-medium hover:bg-subtle", className)}
    >
      <Share2 className="size-4" />شارك على واتساب
    </a>
  );
}

/** Documents to prepare, ticked off in this browser. */
export function DocChecklist({ slug, items }: { slug: string; items: string[] }) {
  const key = `mb-docs-${slug}`;
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => {
    try { setDone(JSON.parse(localStorage.getItem(key) ?? "[]") as number[]); } catch {}
  }, [key]);
  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    setDone(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  };
  return (
    <div>
      <p className="mb-3 text-sm text-muted">{done.length}/{items.length} جاهزة</p>
      <ul className="grid gap-2">
        {items.map((d, i) => {
          const on = done.includes(i);
          return (
            <li key={i}>
              <button type="button" onClick={() => toggle(i)} aria-pressed={on} className={cn("flex w-full items-start gap-3 rounded-xl border p-3 text-start transition-colors", on ? "border-ok/30 bg-ok-soft" : "border-line bg-white hover:bg-subtle")}>
                <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border", on ? "border-ok bg-ok text-white" : "border-line bg-white")}>{on && <Check className="size-3.5" />}</span>
                <span className={cn("text-[15px]", on && "text-muted line-through")}>{d}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
