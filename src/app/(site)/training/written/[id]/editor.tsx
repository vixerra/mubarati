"use client";

import { Clock3, Loader2, Play, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Button } from "~/components/ui";
import { countWords } from "~/lib/training";
import { cn } from "~/lib/utils";
import { api } from "~/trpc/react";

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Timed writing: draft kept in the browser, handed in at the end of the time (it can still be finished after). */
export function WrittenEditor({ taskId, durationMin, wordsMin, lang }: { taskId: string; durationMin: number; wordsMin: number; lang: string }) {
  const key = `written:${taskId}`;
  const router = useRouter();
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [now, setNow] = useState(Date.now());
  const [confirm, setConfirm] = useState(false);
  const warned = useRef(false);

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(key) ?? "null") as { text: string; startedAt: number } | null;
      if (d) { setText(d.text); setStartedAt(d.startedAt); }
    } catch {}
  }, [key]);
  useEffect(() => {
    if (startedAt) localStorage.setItem(key, JSON.stringify({ text, startedAt }));
  }, [text, startedAt, key]);
  useEffect(() => {
    if (!startedAt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [startedAt]);

  const elapsed = startedAt ? Math.floor((now - startedAt) / 1000) : 0;
  const left = durationMin * 60 - elapsed;
  useEffect(() => {
    if (startedAt && left <= 0 && !warned.current) { warned.current = true; toast.warning("انتهى الوقت المحدد: سلّم جوابك كما هو لتقيس نفسك بصدق"); }
  }, [left, startedAt]);

  const submit = api.training.writtenSubmit.useMutation({
    onSuccess: (r) => { localStorage.removeItem(key); router.push(`/training/written/result/${r.id}`); },
    onError: (e) => toast.error(e.message === "PAYWALL" ? "هذا الموضوع خاص بالمشتركين" : e.message),
  });
  const words = countWords(text);

  if (!startedAt)
    return (
      <div className="rounded-2xl border border-dashed border-line p-6 text-center">
        <p className="text-muted">عندما تكون مستعدا، ابدأ العداد: {durationMin} دقيقة، كما في المباراة.</p>
        <Button size="lg" className="mt-4" onClick={() => { setStartedAt(Date.now()); setNow(Date.now()); }}><Play className="size-4" />ابدأ التحرير</Button>
      </div>
    );

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-4 flex items-center gap-3 border-b border-line bg-white/95 px-4 py-3 backdrop-blur">
        <span className={cn("inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-lg font-bold tabular-nums", left <= 0 ? "bg-bad/10 text-bad" : left <= 300 ? "bg-warn/15 text-warn" : "bg-subtle")} dir="ltr">
          <Clock3 className="size-4" />{left > 0 ? mmss(left) : `+${mmss(-left)}`}
        </span>
        <span className={cn("flex-1 text-sm", words >= wordsMin ? "text-ok" : "text-muted")}>{words} كلمة{wordsMin ? ` / ${wordsMin} على الأقل` : ""}</span>
        <Button disabled={submit.isPending} onClick={() => setConfirm(true)}><Send className="size-4" />تسليم</Button>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        dir={lang === "fr" ? "ltr" : "rtl"}
        placeholder={lang === "fr" ? "Rédigez votre réponse : introduction, développement structuré, conclusion…" : "حرر جوابك: مقدمة، عرض منظم في محاور، ثم خاتمة…"}
        className="mt-4 min-h-[60vh] w-full resize-y rounded-2xl border border-line bg-white p-4 text-base leading-8 outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15"
        autoFocus
      />
      <p className="mt-2 text-xs text-muted">المسودة محفوظة في هذا المتصفح: يمكنك إغلاق الصفحة والعودة.</p>
      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="تسليم الجواب؟"
        footer={<><Button variant="ghost" onClick={() => setConfirm(false)}>متابعة التحرير</Button><Button disabled={submit.isPending} onClick={() => submit.mutate({ taskId, text, durationSec: Math.min(elapsed, 6 * 3600) })}>{submit.isPending && <Loader2 className="size-4 animate-spin" />}تسليم</Button></>}
      >
        <p>{words} كلمة في {mmss(Math.min(elapsed, 99 * 60))} دقيقة. بعد التسليم تظهر عناصر الجواب وشبكة التصحيح.</p>
        {words < wordsMin && <p className="mt-2 text-sm text-warn">جوابك أقصر من الحد الأدنى المنتظر ({wordsMin} كلمة).</p>}
      </Modal>
    </div>
  );
}
