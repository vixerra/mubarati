"use client";

import { ArrowLeft, ArrowRight, Brain, CalendarRange, CheckCircle2, Clock3, Flag, Grid3x3, Loader2, Medal, RotateCcw, Send, XCircle } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { ReportQuestion } from "~/components/report-question";
import { Badge, Button, ButtonLink, Card, Progress, Skeleton } from "~/components/ui";
import { fmtDate } from "~/lib/concours";
import { cn, scoreText } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Data = RouterOutputs["training"]["mockGet"];
const LETTERS = { ar: ["أ", "ب", "ج", "د", "هـ", "و"], fr: ["A", "B", "C", "D", "E", "F"] };
const hms = (s: number) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};
const KIND = { mock: "امتحان أبيض", national: "مباراة بيضاء وطنية", diagnostic: "اختبار تشخيصي" } as Record<string, string>;

export function MockRunner({ id }: { id: string }) {
  const q = api.training.mockGet.useQuery({ id }, { refetchOnWindowFocus: false });
  if (q.isLoading) return <div className="mx-auto max-w-3xl space-y-3 px-4 py-10"><Skeleton className="h-16" /><Skeleton className="h-72" /></div>;
  if (!q.data) return <p className="p-10 text-center text-muted">{q.error?.message ?? "غير موجود"}</p>;
  return q.data.submittedAt ? <Results data={q.data} /> : <Paper data={q.data} onDone={() => void q.refetch()} />;
}

function Paper({ data, onDone }: { data: Data; onDone: () => void }) {
  const storeKey = `mock:${data.id}`;
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    try {
      return { ...data.answers, ...(JSON.parse(localStorage.getItem(storeKey) ?? "{}") as Record<string, number>) };
    } catch {
      return data.answers;
    }
  });
  const [flags, setFlags] = useState<Set<string>>(new Set());
  const [idx, setIdx] = useState(0);
  const [grid, setGrid] = useState(false);
  const [confirm, setConfirm] = useState(false);
  // Server clock: the remaining time does not depend on the phone's clock
  const offset = useMemo(() => new Date(data.now).getTime() - Date.now(), [data.now]);
  const endsAt = new Date(data.endsAt).getTime();
  const [left, setLeft] = useState(() => Math.max(0, Math.round((endsAt - Date.now() - offset) / 1000)));

  const save = api.training.mockSave.useMutation();
  const submit = api.training.mockSubmit.useMutation({
    onSuccess: () => { localStorage.removeItem(storeKey); window.scrollTo({ top: 0 }); onDone(); },
    onError: (e) => toast.error(e.message),
  });
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const send = useCallback(() => { if (!submit.isPending && !submit.isSuccess) submit.mutate({ id: data.id, answers: answersRef.current }); }, [submit, data.id]);

  // Timer; at zero the paper is handed in
  useEffect(() => {
    const t = setInterval(() => {
      const s = Math.max(0, Math.round((endsAt - Date.now() - offset) / 1000));
      setLeft(s);
      if (s === 0) { clearInterval(t); toast.info("انتهى الوقت: سُلّمت ورقتك"); send(); }
    }, 1000);
    return () => clearInterval(t);
  }, [endsAt, offset, send]);

  // Local copy at once, server copy every few seconds
  useEffect(() => {
    localStorage.setItem(storeKey, JSON.stringify(answers));
    const t = setTimeout(() => save.mutate({ id: data.id, answers }), 2500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- save identity changes every render
  }, [answers, data.id, storeKey]);

  // Leaving the page by mistake
  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, []);

  const qs = data.questions;
  const cur = qs[idx]!;
  const fr = cur.lang !== "ar";
  const answered = qs.filter((x) => answers[x.id] !== undefined).length;
  const firstSpec = qs.findIndex((x) => x.part === "spec");
  const pick = (i: number) => setAnswers((a) => ({ ...a, [cur.id]: i }));
  const toggleFlag = () => setFlags((f) => { const n = new Set(f); if (n.has(cur.id)) n.delete(cur.id); else n.add(cur.id); return n; });
  const urgent = left <= 300;

  return (
    <div className="mx-auto max-w-3xl px-4 pb-28 pt-4">
      <div className="sticky top-0 z-20 -mx-4 border-b border-line bg-white/95 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-muted">{KIND[data.kind]} · {data.category.name}</p>
            <p className="text-sm font-medium">{answered}/{qs.length} أجبت عنها</p>
          </div>
          <span className={cn("inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-lg font-bold tabular-nums", urgent ? "bg-bad/10 text-bad" : "bg-subtle")} aria-live="off" dir="ltr">
            <Clock3 className="size-4" />{hms(left)}
          </span>
          <Button size="sm" onClick={() => setConfirm(true)}><Send className="size-4" />تسليم</Button>
        </div>
        <Progress value={(answered / qs.length) * 100} className="mt-2" />
      </div>

      {firstSpec > 0 && (
        <div className="mt-4 flex gap-1 rounded-xl bg-subtle p-1 text-sm">
          <button type="button" onClick={() => setIdx(0)} className={cn("flex-1 rounded-lg py-2 font-medium", cur.part === "common" ? "bg-white shadow-sm" : "text-muted")}>الامتحان المشترك · {firstSpec}</button>
          <button type="button" onClick={() => setIdx(firstSpec)} className={cn("flex-1 rounded-lg py-2 font-medium", cur.part === "spec" ? "bg-white shadow-sm" : "text-muted")}>التخصص · {qs.length - firstSpec}</button>
        </div>
      )}

      <Card className="mt-4 p-5 sm:p-6" dir={fr ? "ltr" : "rtl"}>
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm text-muted">{fr ? "Question" : "السؤال"} {idx + 1} / {qs.length} · {cur.topic}</p>
          <button type="button" onClick={toggleFlag} aria-pressed={flags.has(cur.id)} className={cn("inline-flex items-center gap-1 rounded-lg px-2 py-1 text-sm", flags.has(cur.id) ? "bg-warn/15 text-warn" : "text-muted hover:bg-subtle")}>
            <Flag className="size-4" />{flags.has(cur.id) ? "معلّم" : "علّم"}
          </button>
        </div>
        <p className="mt-3 text-lg leading-relaxed font-semibold whitespace-pre-line">{cur.text}</p>
        <div className="mt-5 grid gap-2.5">
          {cur.options.map((o, i) => {
            const on = answers[cur.id] === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => pick(i)}
                className={cn("flex min-h-12 items-center gap-3 rounded-xl border p-3 text-start transition-colors", on ? "border-brand-600 bg-brand-50 ring-2 ring-brand-600/15" : "border-line hover:bg-subtle")}
              >
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg text-sm font-bold", on ? "bg-brand-600 text-white" : "bg-subtle")}>{(fr ? LETTERS.fr : LETTERS.ar)[i]}</span>
                <span className="leading-relaxed">{o}</span>
              </button>
            );
          })}
        </div>
      </Card>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 backdrop-blur pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3">
          <Button variant="outline" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}><ArrowRight className="size-4" />السابق</Button>
          <Button variant="ghost" className="flex-1" onClick={() => setGrid(true)}><Grid3x3 className="size-4" />كل الأسئلة</Button>
          {idx < qs.length - 1 ? (
            <Button onClick={() => setIdx((i) => i + 1)}>التالي<ArrowLeft className="size-4" /></Button>
          ) : (
            <Button onClick={() => setConfirm(true)}><Send className="size-4" />تسليم</Button>
          )}
        </div>
      </div>

      <Modal open={grid} onClose={() => setGrid(false)} title="الأسئلة">
        <div className="mb-3 flex flex-wrap gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><span className="size-3 rounded bg-brand-600" />أجبت</span>
          <span className="inline-flex items-center gap-1"><span className="size-3 rounded bg-warn" />معلّم</span>
          <span className="inline-flex items-center gap-1"><span className="size-3 rounded border border-line" />بدون جواب</span>
        </div>
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
          {qs.map((x, i) => (
            <button
              key={x.id}
              type="button"
              onClick={() => { setIdx(i); setGrid(false); }}
              className={cn(
                "h-10 rounded-lg text-sm font-semibold",
                flags.has(x.id) ? "bg-warn text-white" : answers[x.id] !== undefined ? "bg-brand-600 text-white" : "border border-line",
                i === idx && "ring-2 ring-ink ring-offset-1",
              )}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </Modal>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="تسليم الورقة؟"
        footer={<><Button variant="ghost" onClick={() => setConfirm(false)}>متابعة</Button><Button disabled={submit.isPending} onClick={send}>{submit.isPending && <Loader2 className="size-4 animate-spin" />}تسليم</Button></>}
      >
        <p>أجبت عن {answered} من {qs.length} سؤالا{flags.size ? `، و${flags.size} أسئلة معلّمة` : ""}. بعد التسليم لا يمكن تغيير الأجوبة.</p>
        {qs.length - answered > 0 && <p className="mt-2 text-sm text-warn">{qs.length - answered} أسئلة بدون جواب.</p>}
      </Modal>
    </div>
  );
}

function Results({ data }: { data: Data }) {
  const r = data.result!;
  const [filter, setFilter] = useState<"wrong" | "all">("wrong");
  const pct = (c: number, t: number) => (t ? Math.round((c / t) * 100) : 0);
  const topics = [...r.breakdown.topics].sort((a, b) => pct(a.correct, a.total) - pct(b.correct, b.total));
  const shown = data.questions.filter((x) => filter === "all" || data.answers[x.id] !== x.answer);
  const closed = data.showCorrection;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <p className="text-sm text-muted">{KIND[data.kind]} · {data.category.name}</p>
      <Card className="mt-3 p-6 text-center">
        {!closed ? (
          <>
            <Medal className="mx-auto size-10 text-brand-600" />
            <h1 className="mt-3 text-2xl font-bold">سُلّمت ورقتك</h1>
            <p className="mt-2 text-muted">النقطة والتصحيح والترتيب الوطني تُنشر عند إغلاق المباراة{data.session ? ` في ${fmtDate(data.session.endsAt)}` : ""}.</p>
          </>
        ) : (
          <>
            <p className={cn("text-5xl font-bold tabular-nums", scoreText(r.score))}>{r.score}<span className="text-2xl text-muted">/20</span></p>
            <p className="mt-2 text-muted">{r.correct} جوابا صحيحا من {r.total}</p>
            {data.rank && <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 font-semibold text-brand-700"><Medal className="size-4" />الرتبة {data.rank.position} من {data.rank.of} على الصعيد الوطني</p>}
          </>
        )}
      </Card>

      {closed && (
        <>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {(["common", "spec"] as const).filter((p) => r.breakdown.parts[p].total).map((p) => {
              const x = r.breakdown.parts[p];
              return (
                <Card key={p} className="p-4">
                  <p className="text-sm text-muted">{p === "common" ? "الامتحان المشترك" : "امتحان التخصص"}</p>
                  <p className="mt-1 text-2xl font-bold">{Math.round((x.correct / x.total) * 200) / 10}/20</p>
                  <Progress value={pct(x.correct, x.total)} className="mt-2" />
                </Card>
              );
            })}
          </div>

          <Card className="mt-6 p-5">
            <h2 className="font-bold">النتيجة حسب المحور</h2>
            <p className="text-sm text-muted">ابدأ مراجعتك بالمحاور الأضعف (في الأعلى).</p>
            <ul className="mt-4 space-y-3">
              {topics.map((t) => (
                <li key={t.examId}>
                  <div className="flex justify-between gap-2 text-sm"><span className="truncate">{t.title}</span><span className="shrink-0 font-semibold">{t.correct}/{t.total}</span></div>
                  <Progress value={pct(t.correct, t.total)} tone={pct(t.correct, t.total) >= 60 ? "ok" : "brand"} className="mt-1" />
                </li>
              ))}
            </ul>
          </Card>

          <div className="mt-6 flex flex-wrap gap-2">
            <ButtonLink href="/review"><Brain className="size-4" />راجع أخطائي</ButtonLink>
            <ButtonLink href="/plan" variant="outline"><CalendarRange className="size-4" />خطة المراجعة</ButtonLink>
            {data.kind !== "national" && <ButtonLink href={`/training/mock/${data.category.slug}`} variant="ghost"><RotateCcw className="size-4" />امتحان أبيض جديد</ButtonLink>}
          </div>

          <section className="mt-10">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold">التصحيح</h2>
              <div className="flex gap-1 rounded-xl bg-subtle p-1 text-sm">
                {(["wrong", "all"] as const).map((f) => (
                  <button key={f} type="button" onClick={() => setFilter(f)} className={cn("rounded-lg px-3 py-1.5 font-medium", filter === f ? "bg-white shadow-sm" : "text-muted")}>{f === "wrong" ? "الأخطاء فقط" : "كل الأسئلة"}</button>
                ))}
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {shown.map((x) => {
                const i = data.questions.indexOf(x);
                const mine = data.answers[x.id];
                const fr = x.lang !== "ar";
                return (
                  <Card key={x.id} className="p-4" dir={fr ? "ltr" : "rtl"}>
                    <p className="text-sm text-muted">{i + 1} · {x.topic}</p>
                    <p className="mt-1 font-semibold whitespace-pre-line">{x.text}</p>
                    <ul className="mt-3 space-y-1.5 text-sm">
                      {x.options.map((o, k) => (
                        <li key={k} className={cn("flex items-start gap-2 rounded-lg px-2 py-1.5", k === x.answer ? "bg-ok/10 text-ok" : k === mine ? "bg-bad/10 text-bad" : "")}>
                          {k === x.answer ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> : k === mine ? <XCircle className="mt-0.5 size-4 shrink-0" /> : <span className="size-4 shrink-0" />}
                          {o}
                        </li>
                      ))}
                    </ul>
                    {mine === undefined && <Badge tone="warn" className="mt-2">بدون جواب</Badge>}
                    {x.explanation && <p className="mt-3 rounded-lg bg-subtle p-3 text-sm leading-relaxed">{x.explanation}</p>}
                    <ReportQuestion questionId={x.id} fr={fr} />
                  </Card>
                );
              })}
              {!shown.length && <p className="rounded-2xl border border-dashed border-line p-8 text-center text-muted">لا أخطاء، أحسنت!</p>}
            </div>
          </section>
        </>
      )}
      {!closed && data.session && (
        <div className="mt-6 text-center"><Link href={`/training/national/${data.session.slug}`} className="font-medium text-brand-700 hover:underline">صفحة المباراة البيضاء</Link></div>
      )}
    </div>
  );
}
