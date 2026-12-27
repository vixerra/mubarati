"use client";

import { Check, ChevronDown, Loader2, Lock, RotateCcw, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Button, ButtonLink, Card, Skeleton } from "~/components/ui";
import { countWords } from "~/lib/training";
import { cn, scoreText } from "~/lib/utils";
import { api } from "~/trpc/react";

export function WrittenResult({ id }: { id: string }) {
  const utils = api.useUtils();
  const q = api.training.writtenGet.useQuery({ id });
  const [scores, setScores] = useState<number[] | null>(null);
  const [showText, setShowText] = useState(false);
  const self = api.training.writtenSelfScore.useMutation({
    onSuccess: (r) => { toast.success(`نقطتك: ${r.total}/20`); void utils.training.writtenGet.invalidate({ id }); },
    onError: (e) => toast.error(e.message),
  });
  const ai = api.training.writtenAiCorrect.useMutation({
    onSuccess: () => void utils.training.writtenGet.invalidate({ id }),
    onError: (e) => toast.error(e.message === "PAYWALL" ? "التصحيح الآلي خاص بالمشتركين" : e.message),
  });

  if (q.isLoading) return <div className="space-y-3"><Skeleton className="h-24" /><Skeleton className="h-72" /></div>;
  if (!q.data) return <p className="text-muted">{q.error?.message}</p>;
  const d = q.data;
  const fr = d.task.lang === "fr";
  const cur = scores ?? d.selfScores ?? d.task.rubric.map(() => 0);
  const total = Math.round(cur.reduce((a, b) => a + b, 0) * 10) / 10;
  const mins = Math.round(d.durationSec / 60);

  return (
    <div className="space-y-6">
      <div>
        <Link href={`/training/written/${d.task.id}`} className="text-sm text-muted hover:text-ink">← الموضوع</Link>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">{d.task.title}</h1>
        <p className="mt-1 text-sm text-muted">{countWords(d.text)} كلمة · {mins} دقيقة</p>
      </div>

      {(d.selfScore !== null || d.aiScore !== null) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {d.selfScore !== null && <Card className="p-4"><p className="text-sm text-muted">تقييمك الذاتي</p><p className={cn("text-3xl font-bold", scoreText(d.selfScore))}>{d.selfScore}/20</p></Card>}
          {d.aiScore !== null && <Card className="p-4"><p className="text-sm text-muted">التصحيح الآلي</p><p className={cn("text-3xl font-bold", scoreText(d.aiScore))}>{d.aiScore}/20</p></Card>}
        </div>
      )}

      <Card className="p-5">
        <button type="button" onClick={() => setShowText((v) => !v)} className="flex w-full items-center justify-between font-bold">
          جوابك <ChevronDown className={cn("size-5 transition-transform", showText && "rotate-180")} />
        </button>
        {showText && <p className="mt-3 whitespace-pre-line leading-8" dir={fr ? "ltr" : "rtl"}>{d.text}</p>}
      </Card>

      <Card className="p-5" dir={fr ? "ltr" : "rtl"}>
        <h2 className="font-bold">{fr ? "Éléments de réponse attendus" : "عناصر الجواب المنتظر"}</h2>
        <div className="mt-3 whitespace-pre-line leading-8 text-ink/90">{d.task.modelAnswer}</div>
      </Card>

      <Card className="p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-bold">قيّم جوابك بشبكة التصحيح</h2>
          <span className={cn("text-2xl font-bold tabular-nums", scoreText(total))}>{total}/20</span>
        </div>
        <p className="mt-1 text-sm text-muted">قارن جوابك بالعناصر أعلاه، وكن صارما كما تكون اللجنة.</p>
        <ul className="mt-4 space-y-4">
          {d.task.rubric.map((r, i) => (
            <li key={i}>
              <div className="flex justify-between gap-3 text-sm">
                <span className="font-medium">{r.criterion}</span>
                <span className="shrink-0 tabular-nums text-muted">{cur[i] ?? 0} / {r.points}</span>
              </div>
              {r.hint && <p className="mt-0.5 text-xs text-muted">{r.hint}</p>}
              <input
                type="range" min={0} max={r.points} step={0.5} value={cur[i] ?? 0}
                onChange={(e) => { const n = [...cur]; n[i] = Number(e.target.value); setScores(n); }}
                className="mt-2 w-full accent-brand-600" aria-label={r.criterion}
              />
            </li>
          ))}
        </ul>
        <Button className="mt-5" disabled={self.isPending} onClick={() => self.mutate({ id, scores: cur })}>
          {self.isPending ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}حفظ تقييمي
        </Button>
      </Card>

      {d.ai.enabled && (
        <Card className="border-brand-600/30 p-5">
          <h2 className="flex items-center gap-2 font-bold"><Sparkles className="size-5 text-brand-600" />التصحيح الآلي</h2>
          {d.aiFeedback ? (
            <div className="mt-4 space-y-4" dir={fr ? "ltr" : "rtl"}>
              <p className="leading-7">{d.aiFeedback.summary}</p>
              <ul className="space-y-3">
                {d.aiFeedback.scores.map((s, i) => (
                  <li key={i} className="rounded-xl bg-subtle p-3">
                    <div className="flex justify-between gap-3 text-sm font-semibold"><span>{s.criterion}</span><span className="tabular-nums">{s.points} / {d.task.rubric[i]?.points}</span></div>
                    <p className="mt-1 text-sm text-muted">{s.comment}</p>
                  </li>
                ))}
              </ul>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><p className="font-semibold text-ok">نقط القوة</p><ul className="mt-1 list-disc space-y-1 ps-5 text-sm">{d.aiFeedback.strengths.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><p className="font-semibold text-warn">للتحسين</p><ul className="mt-1 list-disc space-y-1 ps-5 text-sm">{d.aiFeedback.improvements.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <p className="text-xs text-muted">تصحيح آلي تقريبي يساعدك على التحسن، ولا يعوض تقييم اللجنة.</p>
            </div>
          ) : !d.ai.premium ? (
            <div className="mt-3">
              <p className="flex items-center gap-2 text-sm text-muted"><Lock className="size-4" />نقطة وملاحظات مفصلة لكل معيار، متاحة للمشتركين.</p>
              <ButtonLink href="/pricing" variant="outline" className="mt-3">الاشتراك</ButtonLink>
            </div>
          ) : (
            <div className="mt-3">
              <p className="text-sm text-muted">نقطة وملاحظات مفصلة لكل معيار من شبكة التصحيح. بقي لك اليوم {d.ai.left} تصحيحات.</p>
              <Button className="mt-3" disabled={ai.isPending || d.ai.left === 0} onClick={() => ai.mutate({ id })}>
                {ai.isPending ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}{ai.isPending ? "جار التصحيح… (قد يستغرق دقيقة)" : "صحّح جوابي"}
              </Button>
            </div>
          )}
        </Card>
      )}

      <div className="flex flex-wrap gap-2">
        <ButtonLink href={`/training/written/${d.task.id}`} variant="outline"><RotateCcw className="size-4" />أعد التحرير</ButtonLink>
        <ButtonLink href="/training/written" variant="ghost">مواضيع أخرى</ButtonLink>
      </div>
    </div>
  );
}
