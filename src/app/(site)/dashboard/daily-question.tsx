"use client";

import { CheckCircle2, Loader2, Sun, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Card, Skeleton } from "~/components/ui";
import { cn } from "~/lib/utils";
import { api } from "~/trpc/react";

const LETTERS = { ar: ["أ", "ب", "ج", "د", "هـ", "و"], fr: ["A", "B", "C", "D", "E", "F"] };

/** One question a day, the same for everyone in a specialty, with the share of right answers. */
export function DailyQuestion() {
  const router = useRouter();
  const utils = api.useUtils();
  const { data: q, isLoading } = api.study.daily.useQuery();
  const answer = api.study.dailyAnswer.useMutation({
    onSuccess: () => {
      void utils.study.daily.invalidate();
      router.refresh();
    },
    onError: (e) => toast.error(e.message),
  });

  if (isLoading) return <Skeleton className="h-64" />;
  if (!q) return null;
  const fr = q.lang === "fr";
  const letters = fr ? LETTERS.fr : LETTERS.ar;
  const mine = q.mine;
  const rightPct = q.stats.total ? Math.round((q.stats.right / q.stats.total) * 100) : null;

  return (
    <Card className="p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid size-8 place-items-center rounded-lg bg-sun-soft text-warn"><Sun className="size-4" /></span>
        <div className="min-w-0">
          <h2 className="font-semibold">سؤال اليوم</h2>
          <p className="truncate text-xs text-muted">{q.source}</p>
        </div>
      </div>
      <div dir={fr ? "ltr" : "rtl"}>
        <p className="font-medium leading-relaxed">{q.text}</p>
        <div className="mt-3 grid gap-2">
          {q.options.map((o, k) => {
            const state = !mine ? "idle" : k === mine.answer ? "ok" : k === mine.choice ? "bad" : "idle";
            const pending = answer.isPending && answer.variables?.choice === k;
            return (
              <button
                key={k}
                type="button"
                disabled={!!mine || answer.isPending}
                onClick={() => answer.mutate({ choice: k })}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border-[1.5px] px-3 py-2.5 text-start text-sm transition-colors",
                  state === "idle" && "border-line enabled:hover:border-brand-500 enabled:hover:bg-brand-50/50",
                  state === "ok" && "border-ok bg-ok-soft",
                  state === "bad" && "border-bad bg-bad-soft",
                )}
              >
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg text-xs font-semibold", state === "ok" ? "bg-ok text-white" : state === "bad" ? "bg-bad text-white" : "bg-subtle text-muted")}>
                  {pending ? <Loader2 className="size-3.5 animate-spin" /> : letters[k]}
                </span>
                <span className="flex-1">{o}</span>
                {state === "ok" && <CheckCircle2 className="size-4 text-ok" />}
                {state === "bad" && <XCircle className="size-4 text-bad" />}
              </button>
            );
          })}
        </div>
      </div>
      {mine && (
        <div className="animate-in mt-3 space-y-2">
          <p className={cn("text-sm font-semibold", mine.correct ? "text-ok" : "text-bad")}>
            {mine.correct ? "أحسنت! إجابة صحيحة" : "إجابة خاطئة، أضفناه إلى «أخطائي» لتراجعه"}
          </p>
          {mine.explanation && <p className="rounded-xl bg-subtle p-3 text-sm leading-relaxed" dir={fr ? "ltr" : "rtl"}>{mine.explanation}</p>}
          {rightPct !== null && (
            <p className="text-xs text-muted">{rightPct}٪ من {q.stats.total} مترشحا أجابوا بشكل صحيح اليوم · سؤال جديد غدا</p>
          )}
        </div>
      )}
    </Card>
  );
}
