"use client";

import { ArrowLeft, BookOpen, Brain, Check, ClipboardList, FileText, Medal, Mic, Pencil, Stethoscope, Timer } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { Card, Progress } from "~/components/ui";
import { cn, scoreText } from "~/lib/utils";
import type { Plan, PlanTask, TaskKind } from "~/server/plan";
import { PHASES } from "~/lib/plan-phases";
import { api } from "~/trpc/react";

import { GoalForm } from "../dashboard/goal-card";

const ICON: Record<TaskKind, typeof BookOpen> = { diagnostic: Stethoscope, lesson: BookOpen, exam: ClipboardList, review: Brain, mock: Timer, written: FileText, oral: Mic, national: Medal };
const DAY_FMT = new Intl.DateTimeFormat("ar-MA", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const dayLabel = (k: string) => DAY_FMT.format(new Date(`${k}T12:00:00Z`));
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
  const ph = PHASES[plan.phase];
  const phases = ["learn", "consolidate", "final"] as const;

  return (
    <div className="space-y-6">
      <Card className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">{plan.category.ministry} · {plan.category.grade}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">{plan.category.name}</h1>
            <button type="button" onClick={() => setEditing((v) => !v)} className="mt-1 inline-flex items-center gap-1 text-sm text-brand-700 hover:underline"><Pencil className="size-3.5" />تغيير</button>
          </div>
          <div className="text-center">
            {plan.examDay ? (
              <><p className="text-2xl font-bold text-brand-700">اليوم</p><p className="text-sm text-muted">يوم المباراة، بالتوفيق!</p></>
            ) : plan.goalPassed ? (
              <button type="button" onClick={() => setEditing(true)} className="rounded-xl bg-warn/10 px-4 py-3 text-sm font-medium text-warn">مرّ تاريخ مباراتك: حدّثه</button>
            ) : plan.daysLeft !== null ? (
              <><p className="text-4xl font-bold tabular-nums text-brand-700">{plan.daysLeft}</p><p className="text-sm text-muted">يوما قبل المباراة</p></>
            ) : (
              <button type="button" onClick={() => setEditing(true)} className="rounded-xl bg-subtle px-4 py-3 text-sm font-medium">أضف تاريخ المباراة</button>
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
        <div className="mt-6 grid grid-cols-3 gap-1.5">
          {phases.map((k) => (
            <div key={k} className={cn("rounded-lg px-2 py-2 text-center text-xs font-medium sm:text-sm", k === plan.phase ? "bg-brand-600 text-white" : phases.indexOf(k) < phases.indexOf(plan.phase) ? "bg-brand-50 text-brand-700" : "bg-subtle text-muted")}>{PHASES[k].label}</div>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted">{ph.text}</p>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <Card className="p-5 sm:p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold">برنامج اليوم</h2>
            <span className="text-sm text-muted">{n}/{plan.today.length} · ~{minutes} دقيقة</span>
          </div>
          <Progress value={plan.today.length ? (n / plan.today.length) * 100 : 0} tone={n === plan.today.length ? "ok" : "brand"} className="mt-3" />
          <ul className="mt-4 space-y-2">
            {plan.today.map((t) => <TaskRow key={t.key} t={t} done={!!done[t.key]} onToggle={() => flip(t)} />)}
          </ul>
          {n === plan.today.length && plan.today.length > 0 && <p className="mt-4 rounded-xl bg-ok/10 p-3 text-center font-semibold text-ok">أنهيت برنامج اليوم، أحسنت! 🎯</p>}
        </Card>

        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="font-bold">أين تقف؟</h2>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <Stat label="معدل المحاور" value={plan.avg !== null ? `${plan.avg}` : "—"} />
              <Stat label="امتحانات بيضاء" value={String(plan.mocks)} />
              <Stat label="دروس مقروءة" value={`${plan.lessons.read}/${plan.lessons.total}`} />
            </div>
            <ul className="mt-5 space-y-2.5">
              {[...plan.mastery].sort((a, b) => (a.score ?? -1) - (b.score ?? -1)).slice(0, 8).map((m) => (
                <li key={m.id}>
                  <Link href={`/exam/${m.id}`} className="block hover:opacity-80">
                    <div className="flex justify-between gap-2 text-sm"><span className="truncate">{m.title}</span>{m.score !== null ? <b className={scoreText(m.score)}>{m.score}</b> : <span className="text-muted">لم تجرّبه</span>}</div>
                    <Progress value={((m.score ?? 0) / 20) * 100} tone={(m.score ?? 0) >= 12 ? "ok" : "brand"} className="mt-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
          {plan.upcomingSession && (
            <Link href={`/training/national/${plan.upcomingSession.slug}`} className="flex items-center gap-3 rounded-2xl border border-brand-600/30 bg-brand-50 p-4">
              <Medal className="size-6 text-brand-600" />
              <span className="flex-1 text-sm"><b className="block">{plan.upcomingSession.title}</b>مباراة بيضاء وطنية في تخصصك</span>
              <ArrowLeft className="size-4" />
            </Link>
          )}
        </div>
      </div>

      {plan.week.length > 0 && (
        <section>
          <h2 className="text-lg font-bold">الأيام القادمة</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {plan.week.map((d) => (
              <Card key={d.day} className="p-4">
                <p className="text-sm font-semibold">{dayLabel(d.day)}</p>
                <ul className="mt-2 space-y-1.5">
                  {d.tasks.map((t) => {
                    const I = ICON[t.kind];
                    return <li key={t.key} className="flex items-start gap-2 text-sm text-muted"><I className="mt-0.5 size-4 shrink-0" /><span className="line-clamp-1">{t.title}</span></li>;
                  })}
                </ul>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function TaskRow({ t, done, onToggle }: { t: PlanTask; done: boolean; onToggle: () => void }) {
  const I = ICON[t.kind];
  return (
    <li className={cn("flex items-center gap-3 rounded-xl border p-3 transition-colors", done ? "border-ok/30 bg-ok/5" : "border-line")}>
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
          <span className={cn("block truncate font-medium", done && "text-muted line-through")}>{t.title}</span>
          <span className="block truncate text-xs text-muted">{t.detail}</span>
        </span>
        <span className="shrink-0 text-xs text-muted">{t.minutes} د</span>
      </Link>
    </li>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl bg-subtle p-2"><p className="text-lg font-bold">{value}</p><p className="text-xs text-muted">{label}</p></div>;
}
