"use client";

import { ChevronDown, Lock, Mic, Play, RotateCcw, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Badge, Button, Card, Select } from "~/components/ui";
import { ORAL_KINDS } from "~/lib/training";
import { cn } from "~/lib/utils";

export type OralQ = { id: string; kind: string; question: string; tips: string; sample: string | null; ministry: string | null; ministryId: string | null };

const PREP = 30, ANSWER = 120;
const CHECKS = ["جواب منظم: فكرة، مثال، خلاصة", "نظرت إلى اللجنة ولم أقرأ", "تكلمت بهدوء ووضوح", "ربطت الجواب بالمنصب والوزارة", "احترمت الوقت (دقيقتان تقريبا)"];

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j]!, b[i]!]; }
  return b;
}

/** Interview simulation: 5 questions, 30 s to think, 2 min to answer, optional recording kept in the browser. */
export function OralSimulator({ questions, ministries, defaultMinistry, premium }: { questions: OralQ[]; ministries: { id: string; name: string }[]; defaultMinistry: string; premium: boolean }) {
  const [ministry, setMinistry] = useState(defaultMinistry);
  const [set, setSet] = useState<OralQ[] | null>(null);
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<"prep" | "answer" | "done">("prep");
  const [t, setT] = useState(PREP);
  const [rec, setRec] = useState<MediaRecorder | null>(null);
  const [audio, setAudio] = useState<Record<number, string>>({});
  const [micError, setMicError] = useState(false);
  const chunks = useRef<Blob[]>([]);

  const pool = questions.filter((q) => !q.ministryId || !ministry || q.ministryId === ministry);
  const draw = () => {
    // A mix: motivation first, then ministry, situation, personality and technical questions
    const by = (k: string) => shuffle(pool.filter((q) => q.kind === k));
    const order = ["motivation", "ministry", "situation", "personality", "technical"];
    const pick = order.map((k) => by(k)[0]).filter(Boolean) as OralQ[];
    const rest = shuffle(pool.filter((q) => !pick.includes(q)));
    setSet([...pick, ...rest].slice(0, 5));
    setI(0); setPhase("prep"); setT(PREP); setAudio({});
  };

  useEffect(() => {
    if (!set || phase === "done") return;
    const id = setInterval(() => setT((x) => x - 1), 1000);
    return () => clearInterval(id);
  }, [set, phase, i]);
  useEffect(() => {
    if (t > 0 || !set) return;
    if (phase === "prep") startAnswer();
    else if (phase === "answer") stopAnswer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t]);
  useEffect(() => () => { rec?.stream.getTracks().forEach((x) => x.stop()); }, [rec]);

  async function startAnswer() {
    setPhase("answer"); setT(ANSWER);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      chunks.current = [];
      r.ondataavailable = (e) => chunks.current.push(e.data);
      r.onstop = () => {
        const url = URL.createObjectURL(new Blob(chunks.current, { type: r.mimeType }));
        setAudio((a) => ({ ...a, [i]: url }));
        stream.getTracks().forEach((x) => x.stop());
      };
      r.start();
      setRec(r);
    } catch {
      setMicError(true);
    }
  }
  function stopAnswer() {
    if (rec && rec.state !== "inactive") rec.stop();
    setRec(null);
    setPhase("done");
  }
  function next() {
    if (!set) return;
    if (i + 1 >= set.length) { setSet(null); return; }
    setI(i + 1); setPhase("prep"); setT(PREP);
  }

  if (!set)
    return (
      <Card className="p-6">
        <h2 className="text-lg font-bold">محاكاة المقابلة</h2>
        <p className="mt-1 text-sm text-muted">5 أسئلة كما تطرحها اللجنة. لكل سؤال 30 ثانية للتفكير ثم دقيقتان للجواب بصوت مرتفع. يسجل صوتك إن سمحت بالميكروفون، والتسجيل يبقى على جهازك فقط.</p>
        <div className="mt-4 flex flex-wrap items-end gap-3">
          {ministries.length > 0 && <label className="block">
            <span className="mb-1 block text-sm font-medium">الوزارة</span>
            <Select value={ministry} onChange={(e) => setMinistry(e.target.value)} className="min-w-60">
              <option value="">أسئلة عامة</option>
              {ministries.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </Select>
          </label>}
          <Button size="lg" onClick={draw} disabled={pool.length < 3}><Play className="size-4" />ابدأ المحاكاة</Button>
        </div>
      </Card>
    );

  const q = set[i]!;
  const urgent = phase === "answer" && t <= 20;
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between text-sm text-muted">
        <span>السؤال {i + 1} من {set.length}</span>
        <Badge tone="brand">{ORAL_KINDS[q.kind] ?? q.kind}</Badge>
      </div>
      <p dir="auto" className="mt-4 text-start text-xl leading-9 font-bold">{q.question}</p>

      <div className="mt-6 flex items-center gap-4">
        <span className={cn("grid size-20 place-items-center rounded-full font-mono text-2xl font-bold tabular-nums ring-4", phase === "prep" ? "ring-brand-600/20 text-brand-700" : phase === "answer" ? (urgent ? "ring-bad/30 text-bad" : "ring-ok/30 text-ok") : "ring-line text-muted")}>
          {phase === "done" ? "✓" : Math.max(0, t)}
        </span>
        <div className="flex-1">
          <p className="font-semibold">{phase === "prep" ? "فكّر في جوابك" : phase === "answer" ? "أجب بصوت مرتفع" : "انتهى الجواب"}</p>
          <p className="text-sm text-muted">
            {phase === "prep" ? "رتب فكرتين أو ثلاثا ومثالا من تجربتك." : phase === "answer" ? (rec ? "جار التسجيل…" : micError ? "الميكروفون غير متاح: أجب بصوت مرتفع على كل حال." : "…") : "استمع لتسجيلك وقيّم نفسك."}
          </p>
        </div>
        {phase === "prep" && <Button variant="outline" onClick={() => setT(0)}><Mic className="size-4" />أجب الآن</Button>}
        {phase === "answer" && <Button variant="outline" onClick={stopAnswer}><Square className="size-4" />أنهيت</Button>}
      </div>

      {phase === "done" && (
        <div className="mt-6 space-y-4">
          {audio[i] && <audio controls src={audio[i]} className="w-full" />}
          <div>
            <p className="text-sm font-semibold">قيّم جوابك</p>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {CHECKS.map((c) => <li key={c}><label className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-brand-600" />{c}</label></li>)}
            </ul>
          </div>
          <Hints q={q} premium={premium} />
          <div className="flex gap-2">
            <Button onClick={next}>{i + 1 >= set.length ? "إنهاء المحاكاة" : "السؤال التالي"}</Button>
            <Button variant="ghost" onClick={() => { setPhase("prep"); setT(PREP); }}><RotateCcw className="size-4" />أعد السؤال</Button>
          </div>
        </div>
      )}
    </Card>
  );
}

export function Hints({ q, premium }: { q: OralQ; premium: boolean }) {
  return (
    <div className="space-y-3">
      {q.tips && <div className="rounded-xl bg-subtle p-3 text-sm leading-7"><p className="font-semibold">ما تنتظره اللجنة</p><p dir="auto" className="mt-1 text-start whitespace-pre-line text-muted">{q.tips}</p></div>}
      {q.sample !== null ? (
        q.sample && <div className="rounded-xl bg-brand-50 p-3 text-sm leading-7"><p className="font-semibold text-brand-700">مثال لجواب جيد</p><p dir="auto" className="mt-1 text-start whitespace-pre-line">{q.sample}</p></div>
      ) : (
        !premium && <p className="flex items-center gap-2 text-sm text-muted"><Lock className="size-4" />أمثلة الأجوبة متاحة للمشتركين.</p>
      )}
    </div>
  );
}

/** The question bank, grouped by kind, with the tips folded. */
export function OralBank({ questions, premium }: { questions: OralQ[]; premium: boolean }) {
  const [kind, setKind] = useState<string>("");
  const [open, setOpen] = useState<string | null>(null);
  const list = questions.filter((q) => !kind || q.kind === kind);
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold">بنك الأسئلة ({questions.length})</h2>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setKind("")} className={cn("rounded-full px-3 py-1 text-sm", !kind ? "bg-ink text-white" : "bg-subtle text-muted")}>الكل</button>
          {Object.entries(ORAL_KINDS).map(([k, l]) => (
            <button key={k} type="button" onClick={() => setKind(k)} className={cn("rounded-full px-3 py-1 text-sm", kind === k ? "bg-ink text-white" : "bg-subtle text-muted")}>{l}</button>
          ))}
        </div>
      </div>
      <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {list.map((q) => (
          <li key={q.id}>
            <button type="button" onClick={() => setOpen(open === q.id ? null : q.id)} className="flex w-full items-start gap-3 p-4 text-start hover:bg-subtle" aria-expanded={open === q.id}>
              <span className="flex-1">
                <span dir="auto" className="block text-start font-medium">{q.question}</span>
                <span className="mt-1 block text-xs text-muted">{ORAL_KINDS[q.kind]}{q.ministry ? ` · ${q.ministry}` : ""}</span>
              </span>
              <ChevronDown className={cn("mt-1 size-4 shrink-0 text-muted transition-transform", open === q.id && "rotate-180")} />
            </button>
            {open === q.id && <div className="px-4 pb-4"><Hints q={q} premium={premium} /></div>}
          </li>
        ))}
      </ul>
    </section>
  );
}
