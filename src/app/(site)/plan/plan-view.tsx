"use client";

import { ArrowLeft, BookOpen, Brain, CalendarDays, Check, ClipboardList, FileText, Medal, Mic, Pencil, Stethoscope, Timer } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Card, Progress } from "~/components/ui";
import { PHASES } from "~/lib/plan-phases";
import { cn, scoreText } from "~/lib/utils";
import type { Plan, PlanTask, TaskKind } from "~/server/plan";
import { api } from "~/trpc/react";

import { GoalForm } from "../dashboard/goal-card";

const ICON: Record<TaskKind, typeof BookOpen> = { diagnostic: Stethoscope, lesson: BookOpen, exam: ClipboardList, review: Brain, mock: Timer, written: FileText, oral: Mic, national: Medal };
const KIND: Record<TaskKind, string> = { diagnostic: "تشخيص", lesson: "درس", exam: "امتحان", review: "مراجعة", mock: "امتحان أبيض", written: "الكتابي", oral: "الشفوي", national: "مباراة بيضاء" };
const WEEKDAY = new Intl.DateTimeFormat("ar-MA", { weekday: "long", timeZone: "UTC" });
const DAYMONTH = new Intl.DateTimeFormat("ar-MA", { day: "numeric", month: "long", timeZone: "UTC" });
const asDate = (k: string) => new Date(`${k}T12:00:00Z`);
const PHASE_ORDER = ["learn", "consolidate", "final"] as const;
type Cat = { id: string; name: string; ministry: string; grade: string };

export function PlanView({ plan, today, categories }: { plan: Plan; today: string; categories: Cat[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>(() => Object.fromEntries(plan.today.map((t) => [t.key, t.done])));
  const toggle = api.training.planToggle.useMutation({ onError: (e) => toast.error(e.message), onSuccess: () => router.refresh() });

  const flip = (t: PlanTask) => {
    if (t.auto && t.done) return; // detected from activity: cannot be unticked
    const v = !done[t.key];
    setDone((d) => ({ ...d, [t.key]: v }));
    toggle.mutate({ day: today, key: t.key, done: v });
  };
  const n = plan.today.filter((t) => done[t.key]).length;
  const minutes = plan.today.reduce((a, t) => a + t.minutes, 0);
  const phaseIdx = PHASE_ORDER.indexOf(plan.phase);
  const weakest = [...plan.mastery].sort((a, b) => (a.score ?? -1) - (b.score ?? -1)).slice(0, 6);

  return (
    <div className="space-y-6">
      {/* ───────── Goal: specialty, countdown, phase ───────── */}
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm text-muted">{plan.category.ministry} · {plan.category.grade}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{plan.category.name}</h1>
            <button type="button" onClick={() => setEditing((v) => !v)} className="mt-1 inline-flex items-center gap-1 text-sm text-brand-700 hover:underline"><Pencil className="size-3.5" />تغيير التخصص أو التاريخ</button>
          </div>
          <div className="shrink-0">
            {plan.examDay ? (
              <div className="rounded-2xl bg-brand-50 px-5 py-3 text-center"><p className="text-2xl font-bold text-brand-700">اليوم</p><p className="text-sm text-muted">يوم المباراة، بالتوفيق!</p></div>
            ) : plan.goalPassed ? (
              <button type="button" onClick={() => setEditing(true)} className="rounded-2xl bg-warn/10 px-5 py-3 text-sm font-semibold text-warn">مرّ تاريخ مباراتك: حدّثه</button>
            ) : plan.daysLeft !== null ? (
              <div className="rounded-2xl bg-brand-50 px-5 py-3 text-center"><p className="text-4xl leading-none font-bold tabular-nums text-brand-700">{plan.daysLeft}</p><p className="mt-1 text-sm text-muted">يوما قبل المباراة</p></div>
            ) : (
              <button type="button" onClick={() => setEditing(true)} className="rounded-2xl bg-subtle px-5 py-3 text-sm font-semibold"><CalendarDays className="me-1 inline size-4" />أضف تاريخ المباراة</button>
            )}
          </div>
        </div>

        {editing && (
          <div className="mt-5 border-t border-line pt-5">
            <GoalForm
              initial={{ date: plan.goalDate ? new Date(plan.goalDate).toLocaleDateString("en-CA", { timeZone: "Africa/Casablanca" }) : null, daysLeft: plan.daysLeft, category: { id: plan.category.id, name: plan.category.name, slug: plan.category.slug, ministry: plan.category.ministry } }}
              categories={categories}
              onDone={() => { setEditing(false); router.refresh(); }}
              onCancel={() => setEditing(false)}
            />
          </div>
        )}

        {/* Phase stepper */}
        <ol className="mt-6 grid grid-cols-3 gap-2">
          {PHASE_ORDER.map((k, i) => (
            <li key={k} className="min-w-0">
              <div className={cn("h-1.5 rounded-full", i <= phaseIdx ? "bg-brand-600" : "bg-subtle")} />
              <p className={cn("mt-2 flex items-center gap-1.5 truncate text-xs font-semibold sm:text-sm", i === phaseIdx ? "text-brand-700" : i < phaseIdx ? "text-ink" : "text-muted")}>
                <span className={cn("hidden size-5 shrink-0 place-items-center rounded-full text-[11px] sm:grid", i < phaseIdx ? "bg-brand-600 text-white" : i === phaseIdx ? "bg-brand-50 text-brand-700 ring-1 ring-brand-600" : "bg-subtle text-muted")}>
                  {i < phaseIdx ? <Check className="size-3" /> : i + 1}
                </span>
                {PHASES[k].label}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted">{PHASES[plan.phase].text}</p>
      </Card>

      {/* ───────── Main column + side column ───────── */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          {/* Today */}
          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-bold">برنامج اليوم</h2>
              <span className="text-sm text-muted tabular-nums">{n}/{plan.today.length} منجزة · حوالي {minutes} دقيقة</span>
            </div>
            <Progress value={plan.today.length ? (n / plan.today.length) * 100 : 0} tone={n === plan.today.length && n > 0 ? "ok" : "brand"} className="mt-3" />
            <ul className="mt-4 space-y-2">
              {plan.today.map((t) => <TaskRow key={t.key} t={t} done={!!done[t.key]} onToggle={() => flip(t)} />)}
            </ul>
            {n === plan.today.length && plan.today.length > 0 && <p className="mt-4 rounded-xl bg-ok/10 p-3 text-center font-semibold text-ok">أنهيت برنامج اليوم، أحسنت!</p>}
          </Card>

          {/* Next days, as a compact agenda */}
          {plan.week.length > 0 && (
            <Card className="p-5 sm:p-6">
              <h2 className="text-lg font-bold">الأيام القادمة</h2>
              <ul className="mt-3 divide-y divide-line">
                {plan.week.map((d) => (
                  <li key={d.day} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start sm:gap-4">
                    <div className="w-28 shrink-0">
                      <p className="text-sm font-semibold">{WEEKDAY.format(asDate(d.day))}</p>
                      <p className="text-xs text-muted">{DAYMONTH.format(asDate(d.day))}</p>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                      {d.tasks.map((t) => {
                        const I = ICON[t.kind];
                        return (
                          <span key={t.key} className={cn("inline-flex max-w-full items-center gap-1.5 rounded-lg px-2 py-1 text-xs", t.kind === "mock" || t.kind === "national" ? "bg-brand-50 text-brand-700" : "bg-subtle text-muted")} title={t.title}>
                            <I className="size-3.5 shrink-0" />
                            <span className="shrink-0 font-medium">{KIND[t.kind]}</span>
                            {["lesson", "exam", "written", "national"].includes(t.kind) && <span className="truncate border-s border-line ps-1.5" dir="auto">{t.title}</span>}
                          </span>
                        );
                      })}
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>

        {/* Side column */}
        <aside className="min-w-0 space-y-6 lg:sticky lg:top-6">
          {plan.upcomingSession && (
            <Link href={`/training/national/${plan.upcomingSession.slug}`} className="flex items-center gap-3 rounded-2xl border border-brand-600/30 bg-brand-50 p-4 hover:bg-brand-50/70">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600 text-white"><Medal className="size-5" /></span>
              <span className="min-w-0 flex-1 text-sm"><b className="block truncate">{plan.upcomingSession.title}</b><span className="text-muted">مباراة بيضاء وطنية في تخصصك</span></span>
              <ArrowLeft className="size-4 shrink-0" />
            </Link>
          )}

          <Card className="p-5">
            <h2 className="font-bold">أين تقف؟</h2>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <Stat label="معدل المحاور" value={plan.avg !== null ? `${plan.avg}` : "—"} />
              <Stat label="امتحانات بيضاء" value={String(plan.mocks)} />
              <Stat label="دروس مقروءة" value={`${plan.lessons.read}/${plan.lessons.total}`} />
            </div>
            <p className="mt-5 text-sm font-semibold">المحاور الأضعف أولا</p>
            <ul className="mt-2 space-y-3">
              {weakest.map((m) => (
                <li key={m.id}>
                  <Link href={`/exam/${m.id}`} className="block rounded-lg hover:bg-subtle/60">
                    <div className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="min-w-0 truncate" dir="auto">{m.title}</span>
                      {m.score !== null ? <b className={cn("shrink-0 tabular-nums", scoreText(m.score))}>{m.score}</b> : <span className="shrink-0 text-xs text-muted">لم تجرّبه</span>}
                    </div>
                    <Progress value={((m.score ?? 0) / 20) * 100} tone={(m.score ?? 0) >= 12 ? "ok" : "brand"} className="mt-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`/training/mock/${plan.category.slug}`} className="mt-5 flex items-center justify-center gap-1.5 rounded-xl border border-line py-2.5 text-sm font-semibold hover:bg-subtle">
              <Timer className="size-4" />امتحان أبيض كامل
            </Link>
          </Card>
        </aside>
      </div>
    </div>
  );
}

function TaskRow({ t, done, onToggle }: { t: PlanTask; done: boolean; onToggle: () => void }) {
  const I = ICON[t.kind];
  return (
    <li className={cn("flex items-center gap-3 rounded-xl border p-3 transition-colors", done ? "border-ok/30 bg-ok/5" : "border-line hover:border-brand-600/40")}>
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={done}
        aria-label={done ? "أنجزت" : "علّم كمنجز"}
        title={t.auto ? "يُعلَّم تلقائيا عندما تنجزه" : undefined}
        className={cn("grid size-7 shrink-0 place-items-center rounded-full border-2", done ? "border-ok bg-ok text-white" : "border-line hover:border-brand-600")}
      >
        {done && <Check className="size-4" />}
      </button>
      <Link href={t.href} className="flex min-w-0 flex-1 items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><I className="size-4" /></span>
        <span className="min-w-0 flex-1">
          <span className="text-xs font-medium text-brand-700">{KIND[t.kind]}</span>
          <span className={cn("block truncate font-medium", done && "text-muted line-through")} dir="auto">{t.title}</span>
          <span className="block truncate text-xs text-muted">{t.detail}</span>
        </span>
        <span className="shrink-0 rounded-md bg-subtle px-2 py-0.5 text-xs text-muted tabular-nums">{t.minutes} د</span>
      </Link>
    </li>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="min-w-0 rounded-xl bg-subtle px-1 py-2"><p className="text-lg font-bold tabular-nums">{value}</p><p className="truncate text-xs text-muted">{label}</p></div>;
}
