"use client";

import { ArrowLeft, ArrowRight, Brain, CheckCircle2, CircleDashed, Clock3, GraduationCap, Languages, ListChecks, Loader2, LockOpen, RotateCcw, Send, Shuffle, Timer, Trophy, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { ReportQuestion } from "~/components/report-question";
import { ShareScore } from "~/components/share-score";
import { UpsellDialog, type UpsellPlan } from "~/components/subscribe-dialog";
import { Badge, Button, ButtonLink, Card, Progress } from "~/components/ui";
import { LANG_LABEL, cn, scoreTone, shuffle } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Q = { id: string; text: string; options: string[] };
type Exam = { id: string; title: string; lang: string; durationMin: number; perAttempt: number; track: { name: string; slug: string }; questions: Q[] };
/** One drawn question: `perm[k]` is the original index of the option shown at position k. */
type Drawn = { id: string; perm: number[] };
type PQ = Q & { perm: number[] };
type Mode = "practice" | "timed";
type Checked = Record<string, { correct: boolean; answer: number; explanation: string }>;
type Result = RouterOutputs["exam"]["submit"];
type Saved = { mode: Mode; paper: Drawn[]; answers: Record<string, number>; checked: Checked; idx: number; endsAt: number | null };

const LETTERS = { ar: ["أ", "ب", "ج", "د", "هـ", "و"], fr: ["A", "B", "C", "D", "E", "F"] };
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export function ExamRunner({ exam, best, attempts, upsell }: { exam: Exam; best: number | null; attempts: number; upsell?: UpsellPlan[] | null }) {
  const key = `exam:${exam.id}`;
  const fr = exam.lang !== "ar";
  const letters = fr ? LETTERS.fr : LETTERS.ar;
  const t = (ar: string, frText: string) => (fr ? frText : ar);

  const [mode, setMode] = useState<Mode | null>(null);
  const [paper, setPaper] = useState<Drawn[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setChecked] = useState<Checked>({});
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [result, setResult] = useState<Result | null>(null);
  const [confirm, setConfirm] = useState(false);
  const [offer, setOffer] = useState(false);

  // Free users: open the subscription offer shortly after the score appears
  useEffect(() => {
    if (!result || !upsell) return;
    const t = setTimeout(() => setOffer(true), 1200);
    return () => clearTimeout(t);
  }, [result, upsell]);

  const check = api.exam.check.useMutation();
  const submit = api.exam.submit.useMutation({
    onSuccess: (r) => {
      setResult(r);
      sessionStorage.removeItem(key);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    onError: (e) => toast.error(e.message),
  });

  // Restore an unfinished paper after a reload
  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(key) ?? "null") as Saved | null;
      const pool = new Set(exam.questions.map((x) => x.id));
      if (s?.paper?.length && s.paper.every((d) => pool.has(d.id))) {
        setMode(s.mode);
        setPaper(s.paper);
        setAnswers(s.answers);
        setChecked(s.checked);
        setIdx(s.idx);
        setEndsAt(s.endsAt);
      }
    } catch {}
  }, [key, exam.questions]);
  useEffect(() => {
    if (!mode || result) return;
    sessionStorage.setItem(key, JSON.stringify({ mode, paper, answers, checked, idx, endsAt } satisfies Saved));
  }, [key, mode, paper, answers, checked, idx, endsAt, result]);

  // The paper of this attempt: drawn questions, options in shuffled order
  const qs = useMemo<PQ[]>(() => {
    const byId = new Map(exam.questions.map((x) => [x.id, x]));
    return paper.map(({ id, perm }) => {
      const src = byId.get(id)!;
      return { ...src, perm, options: perm.map((i) => src.options[i]!) };
    });
  }, [paper, exam.questions]);
  const q = qs[idx];
  const total = mode ? qs.length : exam.perAttempt;
  const answered = Object.keys(answers).length;
  const left = endsAt ? Math.max(0, Math.round((endsAt - now) / 1000)) : null;

  const doSubmit = useCallback(() => {
    if (!mode || submit.isPending) return;
    setConfirm(false);
    // Shown positions → original option indexes, which is what the server grades
    submit.mutate({
      examId: exam.id,
      mode,
      questionIds: qs.map((x) => x.id),
      answers: Object.fromEntries(qs.map((x) => [x.id, answers[x.id] == null ? null : x.perm[answers[x.id]!]!])),
    });
  }, [mode, submit, exam.id, answers, qs]);

  // Timer
  useEffect(() => {
    if (mode !== "timed" || result) return;
    const i = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(i);
  }, [mode, result]);
  useEffect(() => {
    if (left === 0 && mode === "timed" && !result && !submit.isPending) {
      toast.info("انتهى الوقت، تم تسليم ورقتك");
      doSubmit();
    }
  }, [left, mode, result, submit.isPending, doSubmit]);

  const choose = useCallback(
    (k: number) => {
      if (!mode || result || !q) return;
      if (mode === "practice") {
        if (checked[q.id] || check.isPending) return;
        setAnswers((a) => ({ ...a, [q.id]: k }));
        check.mutate(
          { examId: exam.id, questionId: q.id, choice: q.perm[k]! },
          { onSuccess: (r) => setChecked((c) => ({ ...c, [q.id]: { ...r, answer: q.perm.indexOf(r.answer) } })), onError: (e) => toast.error(e.message) },
        );
      } else {
        setAnswers((a) => ({ ...a, [q.id]: k }));
      }
    },
    [mode, result, checked, q, check, exam.id],
  );

  // Keyboard: 1-6 / letters to answer, arrows to move
  useEffect(() => {
    if (!mode || result || !q) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || confirm) return;
      const n = Number(e.key);
      if (n >= 1 && n <= q.options.length) choose(n - 1);
      const fl = "abcdef".indexOf(e.key.toLowerCase());
      if (fr && fl >= 0 && fl < q.options.length) choose(fl);
      if (e.key === "ArrowLeft") setIdx((i) => Math.min(total - 1, i + 1));
      if (e.key === "ArrowRight") setIdx((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, result, q, choose, total, fr, confirm]);

  /** Draw a fresh paper: random questions from the bank, options shuffled. */
  const start = (m: Mode) => {
    setPaper(shuffle(exam.questions).slice(0, exam.perAttempt).map((x) => ({ id: x.id, perm: shuffle(x.options.map((_, i) => i)) })));
    setMode(m);
    setIdx(0);
    setAnswers({});
    setChecked({});
    setResult(null);
    setEndsAt(m === "timed" ? Date.now() + exam.durationMin * 60_000 : null);
    setNow(Date.now());
  };
  const restart = () => {
    sessionStorage.removeItem(key);
    setMode(null);
    setResult(null);
  };

  const resultById = useMemo(() => new Map(result?.results.map((r) => [r.id, r])), [result]);

  // ───────── Intro ─────────
  if (!mode) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <Link href={`/tracks/${exam.track.slug}`} className="inline-flex items-center gap-1.5 rounded-full bg-subtle px-3 py-1 text-sm text-muted hover:text-ink"><ArrowRight className="size-4" />{exam.track.name}</Link>
        <h1 className="fade-up mt-4 text-2xl leading-snug font-bold tracking-tight sm:text-3xl" dir="auto">{exam.title}</h1>

        <div className="fade-up delay-1 mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          <Fact icon={<ListChecks className="size-5" />} tint="bg-brand-50 text-brand-600" value={total} label="سؤالا" />
          <Fact icon={<Clock3 className="size-5" />} tint="bg-amber-50 text-amber-600" value={exam.durationMin} label="دقيقة" />
          <Fact icon={<Languages className="size-5" />} tint="bg-teal-50 text-teal-600" value={LANG_LABEL[exam.lang] ?? exam.lang} label="لغة الامتحان" small />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {exam.questions.length > total && <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700"><Shuffle className="size-3.5" />بنك من {exam.questions.length} سؤالا · أسئلة جديدة في كل مرة</span>}
          {best != null && <Badge tone={scoreTone(best)}>أفضل نقطة {best}/20 · {attempts} محاولات</Badge>}
        </div>

        <h2 className="mt-10 mb-4 text-lg font-bold">كيف تريد أن تجتاز؟</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
          {[
            { m: "practice" as const, I: GraduationCap, tint: "bg-ok-soft text-ok", t: "وضع التدريب", d: "ترى الجواب الصحيح وشرحه بعد كل سؤال. بلا وقت.", tag: "للتعلّم" },
            { m: "timed" as const, I: Timer, tint: "bg-violet-50 text-violet-600", t: "وضع الامتحان", d: `${exam.durationMin} دقيقة كما في المباراة، والنقطة على 20 في النهاية.`, tag: "لقياس مستواك" },
          ].map(({ m, I, tint, t: title, d, tag }) => (
            <button key={m} onClick={() => start(m)} className="lift group flex items-center gap-4 rounded-3xl border border-line bg-white p-5 text-start sm:flex-col sm:items-start sm:p-6">
              <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl", tint)}><I className="size-7" /></span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2"><span className="text-lg font-bold">{title}</span><span className="rounded-full bg-subtle px-2 py-0.5 text-xs text-muted">{tag}</span></span>
                <span className="mt-1 block text-[15px] leading-relaxed text-muted">{d}</span>
                <span className="mt-3 hidden items-center gap-1 font-semibold text-brand-600 sm:inline-flex">ابدأ <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /></span>
              </span>
              <ArrowLeft className="size-5 shrink-0 text-muted sm:hidden" />
            </button>
          ))}
        </div>
        <p className="mt-6 hidden text-sm text-muted sm:block">نصيحة: استعمل الأرقام 1–4 للإجابة والأسهم للتنقل بين الأسئلة.</p>
      </div>
    );
  }

  // ───────── Results ─────────
  if (result) {
    const tone = scoreTone(result.score);
    const blank = result.results.filter((r) => r.choice == null).length;
    const wrong = result.total - result.correct - blank;
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Card className="animate-in zellige-soft overflow-hidden">
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
            <ScoreRing score={result.score} tone={tone} />
            <div>
              <p className="text-sm text-muted" dir="auto">{exam.title}</p>
              <h1 className="mt-1 text-2xl font-bold">
                {result.score >= 16 ? "نتيجة ممتازة" : result.score >= 12 ? "نتيجة جيدة، واصل" : result.score >= 10 ? "قريب من المعدل" : "تحتاج إلى مراجعة هذا المحور"}
              </h1>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <MiniStat icon={<CheckCircle2 className="size-4" />} tint="bg-ok-soft text-ok" n={result.correct} label="صحيحة" />
                <MiniStat icon={<XCircle className="size-4" />} tint="bg-bad-soft text-bad" n={wrong} label="خاطئة" />
                <MiniStat icon={<CircleDashed className="size-4" />} tint="bg-subtle text-muted" n={blank} label="بلا جواب" />
              </div>
              <p className="mt-3 text-sm text-muted">أفضل نقطة لك: <b className="text-ink tabular-nums">{result.best}/20</b></p>
              {result.rank && (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700">
                  <Trophy className="size-4" />أفضل من {result.rank.beatPct}٪ من {result.rank.others} مترشحا في هذا الامتحان
                </p>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                <Button onClick={restart}><RotateCcw className="size-4" />أعد المحاولة</Button>
                {result.score >= 10 && <ShareScore score={result.score} title={exam.title} track={exam.track.name} beatPct={result.rank?.beatPct ?? null} />}
                <ButtonLink href={`/tracks/${exam.track.slug}`} variant="outline">امتحانات أخرى</ButtonLink>
              </div>
              {result.toReview > 0 && (
                <Link href="/review" className="mt-4 flex items-center gap-2 rounded-xl bg-bad-soft p-3 text-sm hover:underline">
                  <Brain className="size-4 shrink-0 text-bad" />
                  أضفنا {result.toReview} {result.toReview === 1 ? "سؤالا" : "أسئلة"} إلى «أخطائي»: ستعود في الوقت المناسب حتى تتقنها.
                </Link>
              )}
            </div>
          </div>
        </Card>
        {upsell && (
          <>
            <div className="mt-4 flex flex-col items-start gap-3 rounded-2xl border border-brand-600/30 bg-brand-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-start gap-2 text-sm">
                <LockOpen className="mt-0.5 size-4 shrink-0 text-brand-600" />
                <span><span className="font-semibold">واصل التدريب:</span> افتح كل الامتحانات والمواضيع الحقيقية والدروس في كل التخصصات.</span>
              </p>
              <Button onClick={() => setOffer(true)} className="shrink-0">عروض الاشتراك</Button>
            </div>
            <UpsellDialog open={offer} onClose={() => setOffer(false)} plans={upsell} score={result.score} />
          </>
        )}
        <h2 className="mt-10 mb-4 text-lg font-bold">التصحيح المفصل</h2>
        <div className="space-y-4" dir={fr ? "ltr" : "rtl"}>
          {qs.map((qq, i) => {
            const r = resultById.get(qq.id);
            const shownAnswer = r ? qq.perm.indexOf(r.answer) : -1;
            const shownChoice = r?.choice == null ? -1 : qq.perm.indexOf(r.choice);
            return (
              <Card key={qq.id} className="p-5">
                <div className="flex gap-3">
                  {r?.correct ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ok" /> : <XCircle className="mt-0.5 size-5 shrink-0 text-bad" />}
                  <p className="font-semibold">{i + 1}. {qq.text}</p>
                </div>
                <div className="mt-3 grid gap-2">
                  {qq.options.map((o, k) => (
                    <Option key={k} letter={letters[k]!} text={o} state={k === shownAnswer ? "ok" : k === shownChoice ? "bad" : "idle"} disabled />
                  ))}
                </div>
                {r?.choice == null && <p className="mt-2 text-sm text-warn">{t("لم تجب عن هذا السؤال", "Sans réponse")}</p>}
                {r?.explanation && <Explanation fr={fr} text={r.explanation} />}
                <ReportQuestion questionId={qq.id} fr={fr} />
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // ───────── Running ─────────
  if (!q) return null;
  const c = checked[q.id];
  const chosen = answers[q.id];
  const practiceDone = mode === "practice" && Object.keys(checked).length === total;
  const lowTime = left != null && left <= 60;

  return (
    <div className="pb-28">
      <div className="sticky top-14 z-30 border-b border-line bg-bg/90 backdrop-blur-xl sm:top-16">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <p className="min-w-0 flex-1 truncate font-semibold" dir="auto">{exam.title}</p>
          <Badge tone={mode === "timed" ? "brand" : "neutral"}>{mode === "timed" ? "وضع الامتحان" : "وضع التدريب"}</Badge>
          {left != null && (
            <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold tabular-nums", lowTime ? "bg-bad-soft text-bad" : "bg-subtle")} dir="ltr">
              <Clock3 className="size-4" />{mmss(left)}
            </span>
          )}
          <Progress value={(mode === "practice" ? Object.keys(checked).length : answered) / total * 100} className="w-full basis-full" />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pt-8">
        {/* Navigator */}
        <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pt-1 pb-2 [scrollbar-width:none]" aria-label="الأسئلة">
          {qs.map((qq, i) => {
            const ch = checked[qq.id];
            return (
              <button
                key={qq.id}
                onClick={() => setIdx(i)}
                aria-current={i === idx}
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-full border text-sm font-semibold transition-colors",
                  i === idx && "ring-2 ring-brand-500 ring-offset-2 ring-offset-bg",
                  ch ? (ch.correct ? "border-ok bg-ok-soft text-ok" : "border-bad bg-bad-soft text-bad") : answers[qq.id] != null ? "border-ink bg-ink text-bg" : "border-line bg-surface text-muted hover:bg-subtle",
                )}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <Card key={q.id} className="animate-in p-5 sm:p-8" dir={fr ? "ltr" : "rtl"}>
          <p className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 tabular-nums">{t(`السؤال ${idx + 1} من ${total}`, `Question ${idx + 1} / ${total}`)}</p>
          <h2 className="mt-4 mb-6 text-lg leading-relaxed font-semibold sm:text-xl">{q.text}</h2>
          <div className="grid grid-cols-1 gap-3">
            {q.options.map((o, k) => {
              const state = c ? (k === c.answer ? "ok" : k === chosen ? "bad" : "idle") : k === chosen ? (mode === "practice" ? "pending" : "selected") : "idle";
              return <Option key={k} letter={letters[k]!} text={o} state={state} disabled={!!c || (mode === "practice" && check.isPending)} onClick={() => choose(k)} />;
            })}
          </div>
          {c && <Explanation fr={fr} text={c.explanation} correct={c.correct} />}
          {c && <ReportQuestion key={q.id} questionId={q.id} fr={fr} />}
        </Card>
      </div>

      {/* Bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <Button variant="outline" onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} aria-label="السابق"><ArrowRight className="size-4" /><span className="hidden sm:inline">السابق</span></Button>
          <span className="flex-1 text-center text-sm text-muted">{mode === "practice" ? Object.keys(checked).length : answered} / {total} مجاب</span>
          {mode === "timed" ? (
            idx < total - 1 ? (
              <Button variant="outline" onClick={() => setIdx(idx + 1)}><span className="hidden sm:inline">التالي</span><ArrowLeft className="size-4" /></Button>
            ) : null
          ) : !practiceDone ? (
            <Button variant={c ? "primary" : "outline"} onClick={() => setIdx(Math.min(total - 1, idx + 1))} disabled={idx === total - 1}><span className="hidden sm:inline">التالي</span><ArrowLeft className="size-4" /></Button>
          ) : null}
          {(mode === "timed" || practiceDone) && (
            <Button onClick={() => (mode === "timed" && answered < total ? setConfirm(true) : doSubmit())} disabled={submit.isPending}>
              {submit.isPending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              {mode === "timed" ? "سلّم الورقة" : "عرض النتيجة"}
            </Button>
          )}
        </div>
      </div>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="تسليم الورقة؟"
        footer={<><Button variant="ghost" onClick={() => setConfirm(false)}>متابعة الإجابة</Button><Button onClick={doSubmit}>سلّم الآن</Button></>}
      >
        <p className="text-muted">لم تجب عن {total - answered} من أصل {total} أسئلة. الأسئلة الفارغة تحتسب خاطئة.</p>
      </Modal>
    </div>
  );
}

function Option({ letter, text, state, disabled, onClick }: { letter: string; text: string; state: "idle" | "selected" | "pending" | "ok" | "bad"; disabled?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex min-h-14 w-full items-center gap-3 rounded-2xl border-[1.5px] px-4 py-3 text-start text-[15px] transition-all enabled:active:scale-[0.99] sm:text-base",
        state === "idle" && "border-line bg-surface enabled:hover:border-brand-200 enabled:hover:bg-brand-50/40",
        state === "selected" && "border-ink bg-subtle",
        state === "pending" && "border-brand-500 bg-brand-50",
        state === "ok" && "border-ok bg-ok-soft",
        state === "bad" && "border-bad bg-bad-soft",
        disabled && "cursor-default",
      )}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-xl text-sm font-semibold",
          state === "ok" ? "bg-ok text-white" : state === "bad" ? "bg-bad text-white" : state === "selected" ? "bg-ink text-bg" : state === "pending" ? "bg-brand-600 text-white" : "bg-subtle text-muted",
        )}
      >
        {state === "pending" ? <Loader2 className="size-4 animate-spin" /> : letter}
      </span>
      <span className="flex-1">{text}</span>
      {state === "ok" && <CheckCircle2 className="size-5 text-ok" />}
      {state === "bad" && <XCircle className="size-5 text-bad" />}
    </button>
  );
}

function Explanation({ text, fr, correct }: { text: string; fr: boolean; correct?: boolean }) {
  return (
    <div className={cn("animate-in mt-5 rounded-2xl p-4 leading-relaxed sm:p-5", correct === false ? "bg-bad-soft/60" : correct ? "bg-ok-soft/70" : "bg-subtle")}>
      <p className={cn("mb-1 font-semibold", correct === false ? "text-bad" : "text-ok")}>
        {correct === undefined ? (fr ? "Correction" : "التصحيح") : correct ? (fr ? "Bonne réponse" : "إجابة صحيحة") : fr ? "Mauvaise réponse" : "إجابة خاطئة"}
      </p>
      <p className="text-[15px]">{text}</p>
    </div>
  );
}

function ScoreRing({ score, tone }: { score: number; tone: "ok" | "warn" | "bad" }) {
  const r = 52, c = 2 * Math.PI * r;
  const color = tone === "ok" ? "var(--color-ok)" : tone === "warn" ? "var(--color-warn)" : "var(--color-bad)";
  return (
    <div className="relative mx-auto size-36">
      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--color-subtle)" strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - score / 20)} className="ring-anim" style={{ ["--ring-c" as string]: c }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div><span className="text-4xl font-bold tabular-nums">{score}</span><span className="text-muted">/20</span></div>
      </div>
    </div>
  );
}

function Fact({ icon, tint, value, label, small }: { icon: ReactNode; tint: string; value: ReactNode; label: string; small?: boolean }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-3 sm:p-4">
      <span className={cn("grid size-9 place-items-center rounded-xl", tint)}>{icon}</span>
      <p className={cn("mt-2 font-bold tabular-nums", small ? "text-base" : "text-2xl")}>{value}</p>
      <p className="text-sm text-muted">{label}</p>
    </div>
  );
}

function MiniStat({ icon, tint, n, label }: { icon: ReactNode; tint: string; n: number; label: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-3 text-center">
      <span className={cn("mx-auto grid size-8 place-items-center rounded-full", tint)}>{icon}</span>
      <p className="mt-1.5 text-xl font-bold tabular-nums">{n}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
