"use client";

import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Check,
  Cpu,
  Factory,
  GraduationCap,
  HardHat,
  HeartPulse,
  Languages,
  LineChart,
  Minus,
  Network,
  PenLine,
  Plus,
  Scale,
  ShoppingBag,
  Sigma,
  Sprout,
  Briefcase,
  HelpCircle,
} from "lucide-react";
import { useEffect, useRef, useState, type ElementType } from "react";

import { FIELDS, LEVELS, levelLabel, fieldLabel, type Profile } from "~/lib/concours";
import { cn } from "~/lib/utils";

const FIELD_ICON: Record<string, ElementType> = {
  info: Cpu,
  reseaux: Network,
  gestion: Calculator,
  eco: LineChart,
  droit: Scale,
  gc: HardHat,
  indus: Factory,
  sante: HeartPulse,
  commerce: ShoppingBag,
  secretariat: Briefcase,
  lettres: Languages,
  sciences: Sigma,
  agro: Sprout,
};

/** Short labels for the diploma buttons: the level, then an example in small type. */
const LEVEL_HINT: Record<string, [string, string]> = {
  qualif: ["التأهيل المهني", "دبلوم التأهيل"],
  tech: ["الباكالوريا أو تقني", "باك، دبلوم التقني"],
  bac2: ["باك+2", "تقني متخصص، DUT، BTS، DEUG"],
  licence: ["الإجازة", "باك+3، إجازة مهنية"],
  master: ["الماستر", "باك+5"],
  ing: ["مهندس دولة", "دبلوم مهندس"],
  doctorat: ["الدكتوراه", ""],
};

const STEPS = ["الشهادة", "المجال", "العمر"];
const thisYear = () => new Date().getFullYear();

/**
 * Eligibility test as 3 simple questions, one per screen, answered with big buttons.
 * Every answer is saved at once through onChange, so leaving halfway keeps what was given.
 */
export function EligibilityWizard({ profile, onChange, onDone }: { profile: Profile; onChange: (p: Profile) => void; onDone: () => void }) {
  const [step, setStep] = useState(0);
  const [age, setAge] = useState(profile.birthYear ? thisYear() - profile.birthYear : 25);
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // Bring the new question into view after each answer (long lists leave the page scrolled down)
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = root.current;
    if (el && el.getBoundingClientRect().top < 64) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const pick = (p: Profile) => {
    onChange(p);
    setStep((s) => s + 1);
  };
  const finish = () => {
    onChange({ ...profile, birthYear: thisYear() - age });
    onDone();
  };

  return (
    <div ref={root} className="scroll-mt-24">
      {/* Progress */}
      <div className="flex items-center gap-2">
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} aria-label="رجوع" className="grid size-10 shrink-0 place-items-center rounded-full bg-subtle text-muted hover:text-ink">
            <ArrowRight className="size-5" />
          </button>
        )}
        <div className="flex flex-1 gap-1.5">
          {STEPS.map((s, i) => (
            <span key={s} className={cn("h-2 flex-1 rounded-full transition-colors", i <= step ? "bg-brand-600" : "bg-line")} />
          ))}
        </div>
        <span className="shrink-0 text-sm text-muted tabular-nums">{step + 1} / 3</span>
      </div>

      {step === 0 && (
        <Step title="ما هي أعلى شهادة حصلت عليها؟" hint="اختر واحدة فقط.">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {LEVELS.map((l) => {
              const [main, sub] = LEVEL_HINT[l.key] ?? [l.label, ""];
              return (
                <Choice key={l.key} on={profile.level === l.key} onClick={() => pick({ ...profile, level: l.key })} icon={GraduationCap}>
                  <span className="block font-semibold">{main}</span>
                  {sub && <span className="block text-sm text-muted">{sub}</span>}
                </Choice>
              );
            })}
          </div>
        </Step>
      )}

      {step === 1 && (
        <Step title="ما هو مجال دراستك؟" hint="اختر المجال الأقرب لشهادتك.">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {FIELDS.map((f) => (
              <Choice key={f.key} on={profile.field === f.key} onClick={() => pick({ ...profile, field: f.key })} icon={FIELD_ICON[f.key] ?? PenLine} stacked>
                <span className="block text-[15px] leading-snug font-semibold">{f.label}</span>
              </Choice>
            ))}
            <Choice on={false} onClick={() => pick({ ...profile, field: "" })} icon={HelpCircle} stacked>
              <span className="block text-[15px] leading-snug font-semibold text-muted">مجال آخر</span>
            </Choice>
          </div>
        </Step>
      )}

      {step === 2 && (
        <Step title="كم عمرك؟" hint="بعض المباريات عندها سن أقصى.">
          <div className="flex items-center justify-center gap-5 py-4">
            <button type="button" onClick={() => setAge((a) => Math.min(60, a + 1))} aria-label="زد سنة" className="grid size-16 place-items-center rounded-2xl border border-line bg-white text-ink transition active:scale-95 hover:bg-subtle">
              <Plus className="size-7" />
            </button>
            <div className="w-28 text-center">
              <p className="text-6xl font-bold tabular-nums">{age}</p>
              <p className="mt-1 text-muted">سنة</p>
            </div>
            <button type="button" onClick={() => setAge((a) => Math.max(18, a - 1))} aria-label="أنقص سنة" className="grid size-16 place-items-center rounded-2xl border border-line bg-white text-ink transition active:scale-95 hover:bg-subtle">
              <Minus className="size-7" />
            </button>
          </div>
          <button type="button" onClick={finish} className="mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 text-lg font-semibold text-white transition active:scale-[0.98] hover:bg-brand-700">
            اعرض النتيجة <ArrowLeft className="size-5" />
          </button>
        </Step>
      )}
    </div>
  );
}

function Step({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="fade-up mt-5">
      <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
      <p className="mt-1 mb-4 text-muted">{hint}</p>
      {children}
    </div>
  );
}

function Choice({ on, onClick, icon: I, stacked, children }: { on: boolean; onClick: () => void; icon: ElementType; stacked?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "relative flex w-full gap-3 rounded-2xl border-[1.5px] p-4 text-start transition-all active:scale-[0.98]",
        stacked ? "min-h-28 flex-col items-start" : "min-h-16 items-center",
        on ? "border-brand-600 bg-brand-50" : "border-line bg-white hover:border-brand-200",
      )}
    >
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", on ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600")}><I className="size-5" /></span>
      <span className="min-w-0 flex-1">{children}</span>
      {on && <Check className="absolute top-3 left-3 size-5 text-brand-600" />}
    </button>
  );
}

/** What the person answered, as chips, with a button to answer again. */
export function ProfileSummary({ profile, onEdit }: { profile: Profile; onEdit: () => void }) {
  const chips = [
    profile.level && (LEVEL_HINT[profile.level]?.[0] ?? levelLabel(profile.level)),
    profile.field && fieldLabel(profile.field),
    profile.birthYear && `${thisYear() - profile.birthYear} سنة`,
  ].filter(Boolean) as string[];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((c) => <span key={c} className="rounded-full bg-white px-3 py-1.5 text-sm font-medium ring-1 ring-line">{c}</span>)}
      <button type="button" onClick={onEdit} className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-50">
        <PenLine className="size-4" />غيّر أجوبتي
      </button>
    </div>
  );
}
