"use client";

import { AlertTriangle, BarChart3, Check, Flag, Loader2, Pencil, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Skeleton, Textarea } from "~/components/ui";
import { cn, fmtDateTime } from "~/lib/utils";
import { api } from "~/trpc/react";

const REASON: Record<string, string> = {
  WRONG_ANSWER: "الإجابة الصحيحة خاطئة",
  AMBIGUOUS: "غامض أو أكثر من جواب",
  EXPLANATION: "التصحيح غير دقيق",
  TYPO: "خطأ في الكتابة",
  OTHER: "سبب آخر",
};
const letters = ["أ", "ب", "ج", "د", "هـ", "و"];

type Stats = { answered: number; skipped: number; byOption: number[] } | null;
type Q = { id: string; text: string; options: string[]; answer: number; explanation: string; copies: number; stats: Stats; exam: { id: string; title: string; category: { name: string; ministry: { shortName: string } } } };

/** How students answered: one bar per option, the right one in green. */
function AnswerBars({ q }: { q: Q }) {
  const s = q.stats;
  if (!s || !s.answered) return <p className="mt-3 text-sm text-muted">لم يُجب عنه أحد بعد.</p>;
  return (
    <div className="mt-3 grid gap-1.5" dir="auto">
      {q.options.map((o, k) => {
        const n = s.byOption[k] ?? 0, pct = Math.round((n / s.answered) * 100);
        return (
          <div key={k} className="relative overflow-hidden rounded-lg border border-line px-3 py-1.5 text-sm">
            <div className={cn("absolute inset-y-0 start-0", k === q.answer ? "bg-ok/15" : "bg-bad/10")} style={{ width: `${pct}%` }} />
            <div className="relative flex items-center gap-2">
              {k === q.answer ? <Check className="size-4 shrink-0 text-ok" /> : <span className="w-4 shrink-0 text-center text-muted">{letters[k]}</span>}
              <span className="flex-1">{o}</span>
              <span className="tabular-nums text-muted">{pct}% · {n}</span>
            </div>
          </div>
        );
      })}
      <p className="text-xs text-muted">{s.answered} إجابة{s.skipped ? ` · ${s.skipped} بدون جواب` : ""}</p>
    </div>
  );
}

function FixDialog({ q, onClose, onDone }: { q: Q; onClose: () => void; onDone: () => void }) {
  const [text, setText] = useState(q.text);
  const [options, setOptions] = useState(q.options);
  const [answer, setAnswer] = useState(q.answer);
  const [explanation, setExplanation] = useState(q.explanation);
  const [allCopies, setAllCopies] = useState(true);
  const fix = api.admin.fixQuestion.useMutation({
    onSuccess: (r) => {
      toast.success(r.updated > 1 ? `تم تصحيح ${r.updated} نسخ من السؤال` : "تم تصحيح السؤال");
      onDone();
    },
    onError: (e) => toast.error(e.message),
  });
  return (
    <Modal
      open
      wide
      onClose={onClose}
      title="تصحيح السؤال"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>إلغاء</Button>
          <Button onClick={() => fix.mutate({ id: q.id, text, options, answer, explanation, allCopies })} disabled={fix.isPending}>
            {fix.isPending && <Loader2 className="size-4 animate-spin" />}حفظ التصحيح
          </Button>
        </>
      }
    >
      <div className="grid gap-4" dir="auto">
        <Field label="نص السؤال"><Textarea value={text} onChange={(e) => setText(e.target.value)} /></Field>
        <div className="grid gap-2">
          <span className="text-sm font-medium">الاختيارات (اضغط على الدائرة لتحديد الجواب الصحيح)</span>
          {options.map((o, k) => (
            <div key={k} className="flex items-center gap-2">
              <input type="radio" name="answer" className="size-4 accent-[var(--color-ok)]" checked={answer === k} onChange={() => setAnswer(k)} aria-label={`الجواب ${letters[k]}`} />
              <Input value={o} onChange={(e) => setOptions(options.map((x, i) => (i === k ? e.target.value : x)))} />
            </div>
          ))}
        </div>
        <Field label="التصحيح"><Textarea value={explanation} onChange={(e) => setExplanation(e.target.value)} /></Field>
        {q.copies > 1 && (
          <label className="flex items-start gap-3 rounded-xl bg-subtle p-3 text-sm">
            <input type="checkbox" className="mt-0.5 size-4" checked={allCopies} onChange={(e) => setAllCopies(e.target.checked)} />
            <span>طبّق التصحيح على كل النسخ المطابقة ({q.copies} نسخ في تخصصات مختلفة)</span>
          </label>
        )}
      </div>
    </Modal>
  );
}

function QuestionHead({ q }: { q: Q }) {
  return (
    <>
      <p className="text-xs text-muted">
        {q.exam.category.ministry.shortName} · {q.exam.category.name} · <Link href={`/admin/exams/${q.exam.id}`} className="underline">{q.exam.title}</Link>
        {q.copies > 1 && <> · {q.copies} نسخ</>}
      </p>
      <p className="mt-1 font-semibold whitespace-pre-line" dir="auto">{q.text}</p>
    </>
  );
}

function Reports() {
  const [status, setStatus] = useState<"OPEN" | "FIXED" | "DISMISSED">("OPEN");
  const [editing, setEditing] = useState<Q | null>(null);
  const utils = api.useUtils();
  const { data, isLoading } = api.admin.questionReports.useQuery({ status });
  const { data: counts } = api.admin.reportCounts.useQuery();
  const resolve = api.admin.resolveReport.useMutation({
    onSuccess: () => { void utils.admin.questionReports.invalidate(); void utils.admin.reportCounts.invalidate(); },
    onError: (e) => toast.error(e.message),
  });
  const refresh = () => { setEditing(null); void utils.admin.questionReports.invalidate(); void utils.admin.reportCounts.invalidate(); void utils.admin.suspectQuestions.invalidate(); };
  const tabs = [["OPEN", "مفتوحة"], ["FIXED", "مصححة"], ["DISMISSED", "مرفوضة"]] as const;
  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map(([k, l]) => (
          <button key={k} onClick={() => setStatus(k)} className={cn("rounded-full border px-4 py-1.5 text-sm", status === k ? "border-ink bg-ink text-bg" : "border-line hover:bg-subtle")}>
            {l}{counts?.[k] ? ` · ${counts[k]}` : ""}
          </button>
        ))}
      </div>
      {isLoading ? <Skeleton className="h-40" /> : !data?.length ? (
        <EmptyState icon={<Flag className="size-6" />} title="لا توجد بلاغات" text={status === "OPEN" ? "ستظهر هنا البلاغات التي يرسلها المترشحون من صفحة التصحيح." : undefined} />
      ) : (
        <div className="grid gap-4">
          {data.map((r) => (
            <Card key={r.id} className="p-5">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge tone="bad">{REASON[r.reason] ?? r.reason}</Badge>
                <span className="text-xs text-muted">{r.user} · {fmtDateTime(r.createdAt)}</span>
              </div>
              {r.message && <p className="mb-3 rounded-xl bg-warn-soft/60 p-3 text-sm whitespace-pre-line" dir="auto">{r.message}</p>}
              <QuestionHead q={r.question} />
              <AnswerBars q={r.question} />
              {r.question.explanation && <p className="mt-3 rounded-lg bg-subtle p-3 text-sm" dir="auto">{r.question.explanation}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                {r.status === "OPEN" ? (
                  <>
                    <Button onClick={() => setEditing(r.question)}><Pencil className="size-4" />تصحيح السؤال</Button>
                    <Button variant="outline" onClick={() => resolve.mutate({ id: r.id, status: "FIXED" })}><Check className="size-4" />تم (بدون تعديل)</Button>
                    <Button variant="ghost" onClick={() => resolve.mutate({ id: r.id, status: "DISMISSED" })}><X className="size-4" />رفض البلاغ</Button>
                  </>
                ) : (
                  <Button variant="outline" onClick={() => resolve.mutate({ id: r.id, status: "OPEN" })}>إعادة فتح</Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
      {editing && <FixDialog q={editing} onClose={() => setEditing(null)} onDone={refresh} />}
    </>
  );
}

function Suspects() {
  const [min, setMin] = useState(10);
  const [editing, setEditing] = useState<Q | null>(null);
  const utils = api.useUtils();
  const { data, isLoading } = api.admin.suspectQuestions.useQuery({ minAnswers: min });
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
        <span className="text-muted">أقل عدد من الإجابات:</span>
        {[5, 10, 30].map((n) => (
          <button key={n} onClick={() => setMin(n)} className={cn("rounded-full border px-3 py-1", min === n ? "border-ink bg-ink text-bg" : "border-line hover:bg-subtle")}>{n}</button>
        ))}
      </div>
      {isLoading ? <Skeleton className="h-40" /> : !data?.length ? (
        <EmptyState icon={<BarChart3 className="size-6" />} title="لا أسئلة مشبوهة" text="تظهر هنا الأسئلة التي يخطئ فيها أغلب المترشحين، أو التي يختار فيها أغلبهم جوابا آخر غير الجواب المعتمد." />
      ) : (
        <div className="grid gap-4">
          {data.map((q) => (
            <Card key={q.id} className="p-5">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Badge tone={q.rate < 0.3 ? "bad" : "warn"}>{Math.round(q.rate * 100)}% إجابات صحيحة</Badge>
                {q.wrongBeatsRight && <Badge tone="warn"><AlertTriangle className="size-3" />جواب آخر أكثر اختيارا</Badge>}
                {q.openReports > 0 && <Badge tone="bad"><Flag className="size-3" />{q.openReports} بلاغ</Badge>}
              </div>
              <QuestionHead q={q} />
              <AnswerBars q={q} />
              {q.explanation && <p className="mt-3 rounded-lg bg-subtle p-3 text-sm" dir="auto">{q.explanation}</p>}
              <div className="mt-4"><Button variant="outline" onClick={() => setEditing(q)}><Pencil className="size-4" />مراجعة وتصحيح</Button></div>
            </Card>
          ))}
        </div>
      )}
      {editing && <FixDialog q={editing} onClose={() => setEditing(null)} onDone={() => { setEditing(null); void utils.admin.suspectQuestions.invalidate(); void utils.admin.questionReports.invalidate(); }} />}
    </>
  );
}

export default function QuestionsQualityPage() {
  const [tab, setTab] = useState<"reports" | "stats">("reports");
  return (
    <div>
      <PageHeader title="جودة الأسئلة" text="بلاغات المترشحين عن الأخطاء، والأسئلة التي تبدو إحصائياتها غير طبيعية. صحح مرة واحدة وطبّق على كل النسخ." />
      <div className="mb-6 flex gap-1 rounded-2xl bg-subtle p-1 sm:w-fit">
        <button onClick={() => setTab("reports")} className={cn("flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium", tab === "reports" && "bg-surface shadow-sm")}><Flag className="size-4" />البلاغات</button>
        <button onClick={() => setTab("stats")} className={cn("flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium", tab === "stats" && "bg-surface shadow-sm")}><BarChart3 className="size-4" />الإحصائيات</button>
      </div>
      {tab === "reports" ? <Reports /> : <Suspects />}
    </div>
  );
}
