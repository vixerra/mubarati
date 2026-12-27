"use client";

import { ArrowLeft, Brain, CheckCircle2, Loader2, PartyPopper, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button, ButtonLink, Card, Progress, Skeleton } from "~/components/ui";
import { cn, fmtDateTime } from "~/lib/utils";
import { api } from "~/trpc/react";

const LETTERS = { ar: ["أ", "ب", "ج", "د", "هـ", "و"], fr: ["A", "B", "C", "D", "E", "F"] };
const BOX_LABEL = ["", "جديد", "مرة واحدة", "مرتان", "3 مرات", "4 مرات"];

type Outcome = { correct: boolean; answer: number; explanation: string; mastered: boolean; choice: number };

/** Spaced review of missed questions: right answers come back later and later, wrong ones soon. */
export function ReviewRunner() {
  const utils = api.useUtils();
  const { data, isLoading, refetch } = api.study.reviewDue.useQuery(undefined, { refetchOnWindowFocus: false });
  const [idx, setIdx] = useState(0);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [tally, setTally] = useState({ right: 0, wrong: 0, mastered: 0 });
  const answer = api.study.reviewAnswer.useMutation({
    onError: (e) => toast.error(e.message),
  });

  if (isLoading || !data) return <Skeleton className="h-80" />;
  const items = data.items;
  const done = idx >= items.length;

  if (!items.length || done) {
    const reviewed = tally.right + tally.wrong;
    return (
      <Card className="p-8 text-center">
        <span className={cn("mx-auto grid size-16 place-items-center rounded-full", reviewed ? "bg-ok-soft text-ok" : "bg-brand-50 text-brand-600")}>
          {reviewed ? <PartyPopper className="size-8" /> : <Brain className="size-8" />}
        </span>
        {reviewed ? (
          <>
            <h2 className="mt-4 text-xl font-bold">أنهيت مراجعة اليوم</h2>
            <p className="mt-2 text-muted">{tally.right} صحيحة · {tally.wrong} خاطئة{tally.mastered ? ` · ${tally.mastered} أسئلة أتقنتها نهائيا` : ""}</p>
          </>
        ) : data.learning ? (
          <>
            <h2 className="mt-4 text-xl font-bold">لا شيء للمراجعة الآن</h2>
            <p className="mt-2 text-muted">{data.learning} سؤالا قيد المراجعة{data.nextDueAt ? `، الموعد القادم ${fmtDateTime(data.nextDueAt)}` : ""}.</p>
          </>
        ) : (
          <>
            <h2 className="mt-4 text-xl font-bold">لا أخطاء بعد</h2>
            <p className="mt-2 text-muted">كل سؤال تخطئ فيه في امتحان أو في سؤال اليوم يُضاف هنا، ويعود بعد يوم ثم 3 أيام ثم أسبوع... حتى تتقنه.</p>
          </>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {reviewed > 0 && data.due > items.length && (
            <Button onClick={() => { setIdx(0); setTally({ right: 0, wrong: 0, mastered: 0 }); void refetch(); }}>واصل المراجعة</Button>
          )}
          <ButtonLink href="/dashboard" variant="outline">لوحتي</ButtonLink>
        </div>
        {data.mastered > 0 && <p className="mt-6 text-sm text-muted">{data.mastered + tally.mastered} سؤالا متقنا في المجموع</p>}
      </Card>
    );
  }

  const it = items[idx]!;
  const fr = it.question.exam.lang !== "ar";
  const letters = fr ? LETTERS.fr : LETTERS.ar;

  const choose = (k: number) => {
    if (outcome || answer.isPending) return;
    answer.mutate(
      { itemId: it.id, choice: k },
      {
        onSuccess: (r) => {
          setOutcome({ ...r, choice: k });
          setTally((t) => ({ right: t.right + (r.correct ? 1 : 0), wrong: t.wrong + (r.correct ? 0 : 1), mastered: t.mastered + (r.mastered ? 1 : 0) }));
        },
      },
    );
  };
  const next = () => {
    setOutcome(null);
    setIdx((i) => i + 1);
    if (idx + 1 >= items.length) void utils.study.reviewDue.invalidate();
  };

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <Progress value={(idx / items.length) * 100} className="flex-1" />
        <span className="text-sm tabular-nums text-muted">{idx + 1}/{items.length}</span>
      </div>
      <Card className="p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span className="truncate" dir="auto">{it.question.exam.title}</span>
          <span className="rounded-full bg-subtle px-2 py-0.5">{it.box > 1 ? `أجبت صحيحا ${BOX_LABEL[it.box] ?? ""}` : "جديد"} · أخطأت {it.wrongCount}</span>
        </div>
        <div dir={fr ? "ltr" : "rtl"}>
          <p className="text-lg font-semibold leading-relaxed">{it.question.text}</p>
          <div className="mt-4 grid gap-2">
            {it.question.options.map((o, k) => {
              const state = !outcome ? "idle" : k === outcome.answer ? "ok" : k === outcome.choice ? "bad" : "idle";
              const pending = answer.isPending && answer.variables?.choice === k;
              return (
                <button
                  key={k}
                  type="button"
                  disabled={!!outcome || answer.isPending}
                  onClick={() => choose(k)}
                  className={cn(
                    "flex min-h-13 items-center gap-3 rounded-xl border-[1.5px] px-4 py-3 text-start transition-colors",
                    state === "idle" && "border-line enabled:hover:border-brand-500 enabled:hover:bg-brand-50/50",
                    state === "ok" && "border-ok bg-ok-soft",
                    state === "bad" && "border-bad bg-bad-soft",
                  )}
                >
                  <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg text-sm font-semibold", state === "ok" ? "bg-ok text-white" : state === "bad" ? "bg-bad text-white" : "bg-subtle text-muted")}>
                    {pending ? <Loader2 className="size-4 animate-spin" /> : letters[k]}
                  </span>
                  <span className="flex-1">{o}</span>
                  {state === "ok" && <CheckCircle2 className="size-5 text-ok" />}
                  {state === "bad" && <XCircle className="size-5 text-bad" />}
                </button>
              );
            })}
          </div>
        </div>
        {outcome && (
          <div className="animate-in mt-4 space-y-3">
            <p className={cn("font-semibold", outcome.correct ? "text-ok" : "text-bad")}>
              {outcome.mastered ? "أتقنت هذا السؤال نهائيا 🎉" : outcome.correct ? "صحيح! سيعود لاحقا للتثبيت" : "خطأ، سيعود بعد قليل"}
            </p>
            {outcome.explanation && <p className="rounded-xl bg-subtle p-4 leading-relaxed" dir={fr ? "ltr" : "rtl"}>{outcome.explanation}</p>}
            <Button onClick={next} className="w-full sm:w-auto">{idx + 1 < items.length ? "السؤال التالي" : "إنهاء"}<ArrowLeft className="size-4" /></Button>
          </div>
        )}
      </Card>
    </div>
  );
}
