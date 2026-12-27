"use client";

import { ArrowLeft, CalendarClock, Check, Circle, Pencil, Target, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { toast } from "sonner";

import { Button, Card, Select } from "~/components/ui";
import { cn } from "~/lib/utils";
import { api } from "~/trpc/react";

type Cat = { id: string; name: string; ministry: string; grade: string };
type Task = { label: string; hint: string; done: boolean; href?: string };

export type GoalProps = {
  goal: { date: string | null; daysLeft: number | null; category: { id: string; name: string; slug: string; ministry: string } | null };
  progress: { done: number; total: number; mean: number | null } | null;
  pace: number | null;
  tasks: Task[];
  categories: Cat[];
};

export function GoalForm({ initial, categories, onDone, onCancel }: { initial: GoalProps["goal"]; categories: Cat[]; onDone: () => void; onCancel?: () => void }) {
  const ids = useId();
  const [date, setDate] = useState(initial.date ?? "");
  const [cat, setCat] = useState(initial.category?.id ?? "");
  const [err, setErr] = useState("");
  const save = api.study.setGoal.useMutation({
    onSuccess: () => {
      toast.success("تم حفظ مباراتك");
      onDone();
    },
    onError: (e) => setErr(e.message),
  });
  const byMinistry = categories.reduce<Record<string, Cat[]>>((acc, c) => ((acc[c.ministry] ??= []).push(c), acc), {});
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Casablanca" });
  return (
    <form
      className="grid grid-cols-1 gap-3 sm:grid-cols-[1.4fr_1fr_auto] sm:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        if (!cat && !date) return setErr("اختر تخصصك أو تاريخ المباراة");
        save.mutate({ date: date || null, categoryId: cat || null });
      }}
    >
      <label className="grid gap-1.5" htmlFor={`${ids}-cat`}>
        <span className="text-sm font-medium">التخصص الذي تحضّره</span>
        <Select id={`${ids}-cat`} value={cat} onChange={(e) => { setCat(e.target.value); setErr(""); }}>
          <option value="">— اختر —</option>
          {Object.entries(byMinistry).map(([m, list]) => (
            <optgroup key={m} label={m}>
              {list.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.grade}</option>)}
            </optgroup>
          ))}
        </Select>
      </label>
      <label className="grid gap-1.5" htmlFor={`${ids}-date`}>
        <span className="text-sm font-medium">تاريخ المباراة</span>
        <input
          id={`${ids}-date`}
          type="date"
          min={today}
          value={date}
          onChange={(e) => { setDate(e.target.value); setErr(""); }}
          className="h-11 rounded-xl border border-line bg-surface px-3 text-[15px] outline-none focus:border-brand-500"
        />
      </label>
      <div className="flex gap-2">
        {onCancel && <Button type="button" variant="ghost" onClick={onCancel} aria-label="إلغاء"><X className="size-4" /></Button>}
        <Button type="submit" disabled={save.isPending} className="flex-1">حفظ</Button>
      </div>
      <p aria-live="polite" className="text-sm text-bad sm:col-span-3">{err}</p>
    </form>
  );
}

/** "Mon concours": countdown to the exam, progress in the specialty and today's plan. */
export function GoalCard(p: GoalProps) {
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const has = !!(p.goal.date || p.goal.category);
  const refresh = () => {
    setEditing(false);
    router.refresh();
  };

  if (!has || editing) {
    return (
      <Card className="p-5 sm:p-6">
        <div className="mb-4 flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><Target className="size-5" /></span>
          <div>
            <h2 className="font-semibold">مباراتي القادمة</h2>
            <p className="text-sm text-muted">حدد تخصصك وتاريخ المباراة: نعد لك العد التنازلي وخطة يومية، ويصبح سؤال اليوم من تخصصك.</p>
          </div>
        </div>
        <GoalForm initial={p.goal} categories={p.categories} onDone={refresh} onCancel={has ? () => setEditing(false) : undefined} />
      </Card>
    );
  }

  const d = p.goal.daysLeft;
  const allDone = p.tasks.every((t) => t.done);
  return (
    <Card className="overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr]">
        <div className="flex flex-col justify-between gap-4 bg-brand-900 p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm text-white/80"><CalendarClock className="size-4" />مباراتي</span>
            <button onClick={() => setEditing(true)} className="grid size-8 place-items-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white" aria-label="تعديل المباراة">
              <Pencil className="size-4" />
            </button>
          </div>
          {d === null ? (
            <p className="text-lg font-bold">بدون تاريخ<span className="block text-sm font-normal text-white/70">أضف التاريخ لترى العد التنازلي</span></p>
          ) : d < 0 ? (
            <p className="text-lg font-bold">مر موعد المباراة<span className="block text-sm font-normal text-white/70">حدّث التاريخ لمباراتك القادمة</span></p>
          ) : (
            <p>
              <span className="block text-6xl font-bold tabular-nums leading-none">{d}</span>
              <span className="text-white/80">{d === 0 ? "اليوم! بالتوفيق" : d === 1 ? "يوم متبق" : d === 2 ? "يومان متبقيان" : d <= 10 ? "أيام متبقية" : "يوما متبقيا"}</span>
            </p>
          )}
          {p.goal.category && (
            <Link href={`/tracks/${p.goal.category.slug}`} className="text-sm leading-snug text-white/90 hover:underline">
              {p.goal.category.name}
              <span className="block text-xs text-white/60">{p.goal.category.ministry}</span>
            </Link>
          )}
        </div>

        <div className="p-5">
          {p.progress && (
            <div className="mb-4">
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium">تقدمك في التخصص</span>
                <span className="tabular-nums text-muted">{p.progress.done}/{p.progress.total} امتحانا{p.progress.mean !== null && ` · المعدل ${p.progress.mean}/20`}</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-subtle">
                <div className="h-full rounded-full bg-brand-600" style={{ width: `${p.progress.total ? (p.progress.done / p.progress.total) * 100 : 0}%` }} />
              </div>
              {p.pace !== null && p.pace > 0 && (
                <p className="mt-1.5 text-xs text-muted">لإنهاء كل الامتحانات قبل المباراة: حوالي {p.pace} {p.pace === 1 ? "امتحان" : "امتحانات"} في الأسبوع.</p>
              )}
            </div>
          )}
          <p className="mb-2 flex items-center justify-between text-sm font-semibold">
            خطة اليوم
            {allDone && <span className="rounded-full bg-ok-soft px-2 py-0.5 text-xs text-ok">أنجزت كل شيء اليوم 🎉</span>}
          </p>
          <ul className="space-y-1.5">
            {p.tasks.map((t) => {
              const body = (
                <>
                  {t.done ? <Check className="size-5 shrink-0 rounded-full bg-ok p-0.5 text-white" /> : <Circle className="size-5 shrink-0 text-line" />}
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm font-medium", t.done && "text-muted line-through")}>{t.label}</span>
                    <span className="block truncate text-xs text-muted" dir="auto">{t.hint}</span>
                  </span>
                  {t.href && !t.done && <ArrowLeft className="size-4 text-muted" />}
                </>
              );
              return (
                <li key={t.label}>
                  {t.href && !t.done ? (
                    <Link href={t.href} className="flex items-center gap-3 rounded-xl p-2 hover:bg-subtle">{body}</Link>
                  ) : (
                    <div className="flex items-center gap-3 p-2">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Card>
  );
}
