"use client";

import { Check, Flag, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Button } from "~/components/ui";
import { cn } from "~/lib/utils";
import { api } from "~/trpc/react";

const REASONS = [
  { key: "WRONG_ANSWER", ar: "الإجابة الصحيحة خاطئة", fr: "La bonne réponse indiquée est fausse" },
  { key: "AMBIGUOUS", ar: "السؤال غامض أو له أكثر من جواب", fr: "Question ambiguë ou plusieurs réponses possibles" },
  { key: "EXPLANATION", ar: "التصحيح غير دقيق", fr: "La correction est inexacte" },
  { key: "TYPO", ar: "خطأ في الكتابة", fr: "Faute de frappe" },
  { key: "OTHER", ar: "سبب آخر", fr: "Autre" },
] as const;
type Reason = (typeof REASONS)[number]["key"];

/** Small link under a corrected question that opens a form to flag an error. */
export function ReportQuestion({ questionId, fr }: { questionId: string; fr: boolean }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [reason, setReason] = useState<Reason>("WRONG_ANSWER");
  const [message, setMessage] = useState("");
  const t = (ar: string, f: string) => (fr ? f : ar);
  const send = api.report.question.useMutation({
    onSuccess: () => {
      setDone(true);
      setOpen(false);
      toast.success(t("شكرا! سنراجع هذا السؤال في أقرب وقت.", "Merci ! Nous allons vérifier cette question."));
    },
    onError: (e) => toast.error(e.message),
  });

  if (done)
    return (
      <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
        <Check className="size-4 text-ok" />{t("تم إرسال البلاغ", "Signalement envoyé")}
      </p>
    );

  return (
    <>
      <button onClick={() => setOpen(true)} className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted hover:text-bad">
        <Flag className="size-4" />{t("إبلاغ عن خطأ في هذا السؤال", "Signaler une erreur")}
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={t("إبلاغ عن خطأ", "Signaler une erreur")}
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>{t("إلغاء", "Annuler")}</Button>
            <Button onClick={() => send.mutate({ questionId, reason, message })} disabled={send.isPending || (reason === "OTHER" && message.trim().length < 3)}>
              {send.isPending && <Loader2 className="size-4 animate-spin" />}{t("إرسال", "Envoyer")}
            </Button>
          </>
        }
      >
        <div dir={fr ? "ltr" : "rtl"}>
          <p className="mb-3 text-sm text-muted">{t("ما المشكلة في هذا السؤال؟", "Quel est le problème ?")}</p>
          <div className="grid gap-2">
            {REASONS.map((r) => (
              <label key={r.key} className={cn("flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3", reason === r.key ? "border-brand-600 bg-brand-50" : "border-line hover:bg-subtle")}>
                <input type="radio" name="reason" className="accent-brand-600" checked={reason === r.key} onChange={() => setReason(r.key)} />
                <span>{fr ? r.fr : r.ar}</span>
              </label>
            ))}
          </div>
          <label className="mt-4 block text-sm font-medium">
            {t("تفاصيل (اختياري): ما هو الجواب الصحيح في رأيك؟ ما مصدرك؟", "Détails (facultatif) : quelle est selon vous la bonne réponse ? Votre source ?")}
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} rows={3} className="mt-2 w-full rounded-xl border border-line bg-surface px-3 py-2 text-base font-normal outline-none focus:border-brand-600" />
          </label>
        </div>
      </Modal>
    </>
  );
}
