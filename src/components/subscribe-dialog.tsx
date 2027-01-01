"use client";

import { ArrowLeft, Check, CheckCircle2, Copy, FileText, ImageUp, Landmark, Loader2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Button, ButtonLink, Input } from "~/components/ui";
import { cn, fmtMAD } from "~/lib/utils";
import { api } from "~/trpc/react";
import { track } from "~/components/visit-tracker";

type Plan = { id: string; name: string; priceMad: number; durationDays: number };

const fmtRib = (rib: string) => `${rib.slice(0, 3)} ${rib.slice(3, 6)} ${rib.slice(6, 22)} ${rib.slice(22)}`;
const PHONE_RE = /^(?:\+?212|00212|0)[5-7]\d{8}$/;
const MAX_BYTES = 4 * 1024 * 1024;

async function copy(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`تم نسخ ${what}`);
  } catch {
    toast.error("تعذر النسخ");
  }
}

/** Phone photos are often 5–10 MB: shrink images in the browser before sending. */
async function shrinkImage(file: File): Promise<File> {
  if (!file.type.startsWith("image/") || file.type === "image/gif") return file;
  if (file.size < 1.2 * 1024 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.85));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

function CopyRow({ label, value, display, mono }: { label: string; value: string; display?: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className={cn("truncate font-semibold", mono && "font-mono text-[15px] tracking-wide")} dir={mono ? "ltr" : undefined}>
          {display ?? value}
        </p>
      </div>
      <button
        type="button"
        onClick={() => void copy(value, label)}
        className="grid size-9 shrink-0 place-items-center rounded-lg border border-line text-muted hover:bg-subtle hover:text-ink"
        aria-label={`نسخ ${label}`}
      >
        <Copy className="size-4" />
      </button>
    </div>
  );
}

function Steps({ step }: { step: 1 | 2 | 3 }) {
  const items = ["أدِّ المبلغ", "أرسل الوصل", "توصل بالرمز"];
  return (
    <ol className="mb-5 grid grid-cols-3 gap-2 text-center text-xs">
      {items.map((t, i) => (
        <li key={t} className="flex flex-col items-center gap-1.5">
          <span
            className={cn(
              "grid size-7 place-items-center rounded-full text-[13px] font-semibold",
              i + 1 < step ? "bg-ok text-white" : i + 1 === step ? "bg-brand-600 text-white" : "bg-subtle text-muted",
            )}
          >
            {i + 1 < step ? <Check className="size-4" /> : i + 1}
          </span>
          <span className={cn(i + 1 === step ? "font-semibold text-ink" : "text-muted")}>{t}</span>
        </li>
      ))}
    </ol>
  );
}

function PaymentFlow({ plan, onClose }: { plan: Plan; onClose: () => void }) {
  const router = useRouter();
  const utils = api.useUtils();
  const ids = useId();
  const info = api.billing.paymentInfo.useQuery();
  const mine = api.billing.myPayments.useQuery();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [phone, setPhone] = useState("");
  const [payerName, setPayerName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ phone?: string; file?: string; form?: string }>({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!file || !file.type.startsWith("image/")) return setPreview(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const pending = mine.data?.find((p) => p.status === "PENDING");

  if (info.isLoading || mine.isLoading) {
    return <div className="grid h-48 place-items-center"><Loader2 className="size-6 animate-spin text-muted" /></div>;
  }

  if (pending && step !== 3) {
    return (
      <div className="space-y-4 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-warn-soft text-warn"><Loader2 className="size-7" /></span>
        <p className="text-lg font-semibold">لديك طلب قيد المراجعة</p>
        <p className="text-muted">أرسلت وصل أداء «{pending.plan.name}». سنتحقق منه ونرسل لك رمز التفعيل عبر الهاتف في أقرب وقت.</p>
        <Button variant="outline" className="w-full" onClick={onClose}>حسنا</Button>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="space-y-4 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-ok-soft text-ok"><CheckCircle2 className="size-9" /></span>
        <p className="text-xl font-bold">توصلنا بوصلك</p>
        <p className="text-muted">
          سنتحقق من التحويل ونرسل رمز التفعيل إلى رقمك <span dir="ltr" className="font-semibold text-ink">{phone}</span> عبر واتساب أو رسالة قصيرة، عادة خلال 24 ساعة.
        </p>
        <p className="rounded-xl bg-subtle p-3 text-sm text-muted">يظهر الرمز أيضا في صفحة الأسعار فور قبول الطلب.</p>
        <Button className="w-full" onClick={onClose}>فهمت</Button>
      </div>
    );
  }

  const accounts = info.data?.accounts ?? [];

  if (step === 1) {
    return (
      <div>
        <Steps step={1} />
        <div className="mb-4 flex items-center justify-between rounded-2xl bg-brand-50 p-4">
          <div>
            <p className="text-sm text-brand-700">{plan.name}</p>
            <p className="text-2xl font-bold text-brand-900">{fmtMAD(plan.priceMad)}</p>
          </div>
          <button
            type="button"
            onClick={() => void copy(String(plan.priceMad), "المبلغ")}
            className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-sm font-medium text-brand-700 hover:bg-brand-100"
          >
            <Copy className="size-4" /> نسخ المبلغ
          </button>
        </div>

        {accounts.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-5 text-center text-muted">
            معلومات الحساب البنكي غير متوفرة حاليا. حاول لاحقا أو تواصل معنا.
          </p>
        ) : (
          <>
            <p className="mb-2 text-sm text-muted">حوّل المبلغ إلى {accounts.length > 1 ? "أحد الحسابين" : "الحساب"} التالي:</p>
            <div className="space-y-3">
              {accounts.map((a) => (
                <div key={a.rib} className="rounded-2xl border border-line p-4">
                  <p className="mb-1 flex items-center gap-2 font-semibold">
                    <span className="grid size-8 place-items-center rounded-lg bg-brand-900 text-white"><Landmark className="size-4" /></span>
                    {a.bank}
                  </p>
                  <div className="divide-y divide-line">
                    <CopyRow label="اسم المستفيد" value={a.holder} />
                    <CopyRow label="RIB" value={a.rib} display={fmtRib(a.rib)} mono />
                  </div>
                </div>
              ))}
            </div>
            {info.data?.instructions && <p className="mt-3 whitespace-pre-line rounded-xl bg-subtle p-3 text-sm text-muted">{info.data.instructions}</p>}
          </>
        )}
        <Button className="mt-5 w-full" size="lg" disabled={accounts.length === 0} onClick={() => setStep(2)}>
          أديت المبلغ، أرسل الوصل <ArrowLeft className="size-4" />
        </Button>
      </div>
    );
  }

  const submit = async () => {
    const e: typeof errors = {};
    if (!PHONE_RE.test(phone.replace(/[\s.-]/g, ""))) e.phone = "أدخل رقما مغربيا صحيحا، مثال: 0612345678";
    if (!file) e.file = "أرفق صورة أو ملف PDF لوصل التحويل";
    setErrors(e);
    if (e.phone || e.file || !file) return;

    setSending(true);
    try {
      const toSend = await shrinkImage(file);
      if (toSend.size > MAX_BYTES) {
        setErrors({ file: "الملف كبير جدا (الحد الأقصى 4 ميغا)" });
        return;
      }
      const fd = new FormData();
      fd.set("planId", plan.id);
      fd.set("phone", phone);
      fd.set("payerName", payerName);
      fd.set("receipt", toSend);
      const res = await fetch("/api/payments", { method: "POST", body: fd });
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setErrors({ form: body.error ?? "تعذر الإرسال، حاول مرة أخرى" });
        return;
      }
      setStep(3);
      void utils.billing.myPayments.invalidate();
      router.refresh();
    } catch {
      setErrors({ form: "تعذر الاتصال، تحقق من الإنترنت وحاول مرة أخرى" });
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={(ev) => {
        ev.preventDefault();
        void submit();
      }}
      noValidate
    >
      <Steps step={2} />
      <div className="space-y-4">
        <div>
          <label htmlFor={`${ids}-file`} className="mb-1.5 block text-sm font-medium">وصل التحويل (صورة أو PDF)</label>
          <label
            htmlFor={`${ids}-file`}
            className={cn(
              "flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed p-4 transition-colors hover:border-brand-500 hover:bg-brand-50/50",
              errors.file ? "border-bad" : file ? "border-ok bg-ok-soft/40" : "border-line",
            )}
          >
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="معاينة الوصل" className="size-16 shrink-0 rounded-lg object-cover" />
            ) : (
              <span className="grid size-16 shrink-0 place-items-center rounded-lg bg-subtle text-muted">
                {file ? <FileText className="size-7" /> : <ImageUp className="size-7" />}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{file ? file.name : "اختر ملفا أو التقط صورة"}</span>
              <span className="block text-sm text-muted">JPG، PNG، WEBP أو PDF · 4 ميغا كحد أقصى</span>
            </span>
            {file && (
              <button
                type="button"
                onClick={(ev) => {
                  ev.preventDefault();
                  setFile(null);
                }}
                className="grid size-8 place-items-center rounded-lg text-muted hover:bg-subtle"
                aria-label="إزالة الملف"
              >
                <X className="size-4" />
              </button>
            )}
          </label>
          <input
            id={`${ids}-file`}
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            className="sr-only"
            aria-describedby={`${ids}-file-err`}
            onChange={(ev) => {
              setFile(ev.target.files?.[0] ?? null);
              setErrors((x) => ({ ...x, file: undefined, form: undefined }));
              ev.target.value = "";
            }}
          />
          <p id={`${ids}-file-err`} aria-live="polite" className="mt-1 text-sm text-bad">{errors.file}</p>
        </div>

        <div>
          <label htmlFor={`${ids}-phone`} className="mb-1.5 block text-sm font-medium">رقم الهاتف (واتساب) لنرسل لك الرمز</label>
          <Input
            id={`${ids}-phone`}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder="06 12 34 56 78"
            value={phone}
            aria-invalid={!!errors.phone}
            aria-describedby={`${ids}-phone-err`}
            onChange={(ev) => {
              setPhone(ev.target.value);
              setErrors((x) => ({ ...x, phone: undefined, form: undefined }));
            }}
            className={cn("text-start", errors.phone && "border-bad")}
          />
          <p id={`${ids}-phone-err`} aria-live="polite" className="mt-1 text-sm text-bad">{errors.phone}</p>
        </div>

        <div>
          <label htmlFor={`${ids}-name`} className="mb-1.5 block text-sm font-medium">
            اسم صاحب التحويل <span className="font-normal text-muted">(اختياري، إن كان مختلفا عن اسمك)</span>
          </label>
          <Input id={`${ids}-name`} autoComplete="name" value={payerName} maxLength={80} onChange={(ev) => setPayerName(ev.target.value)} />
        </div>

        <p aria-live="polite" className={cn("text-sm text-bad", errors.form && "rounded-xl bg-bad-soft p-3")}>{errors.form}</p>

        <div className="flex gap-2">
          <Button type="button" variant="outline" onClick={() => setStep(1)}>رجوع</Button>
          <Button type="submit" className="flex-1" disabled={sending}>
            {sending && <Loader2 className="size-4 animate-spin" />} إرسال الوصل
          </Button>
        </div>
      </div>
    </form>
  );
}

/** "اشترك" button of a paid plan: opens the bank-transfer pop-up (or sends to login first). */
export function SubscribeButton({ plan, signedIn, highlighted, label = "اشترك", className = "mt-6 w-full" }: { plan: Plan; signedIn: boolean; highlighted?: boolean; label?: string; className?: string }) {
  const [open, setOpen] = useState(false);
  if (!signedIn) {
    return (
      <ButtonLink href="/login?callbackUrl=%2Fpricing" variant={highlighted ? "primary" : "outline"} className={className}>
        {label}
      </ButtonLink>
    );
  }
  return (
    <>
      <Button
        variant={highlighted ? "primary" : "outline"}
        className={className}
        onClick={() => {
          setOpen(true);
          track("paywall_open");
        }}
      >
        {label}
      </Button>
      <Modal open={open} onClose={() => setOpen(false)} title={`الاشتراك · ${plan.name}`}>
        {open && <PaymentFlow plan={plan} onClose={() => setOpen(false)} />}
      </Modal>
    </>
  );
}

export type UpsellPlan = Plan & { highlighted: boolean };

/**
 * Shown at the end of an exam to users without a paid plan: why subscribe, the plans,
 * then the same bank-transfer flow as the pricing page.
 */
export function UpsellDialog({ open, onClose, plans, score }: { open: boolean; onClose: () => void; plans: UpsellPlan[]; score: number }) {
  const best = plans.find((p) => p.highlighted) ?? plans[plans.length - 1];
  const [chosen, setChosen] = useState<string | undefined>(best?.id);
  const [paying, setPaying] = useState(false);
  const plan = plans.find((p) => p.id === chosen) ?? best;

  useEffect(() => {
    if (open) {
      setPaying(false);
      track("paywall_open");
    }
  }, [open]);

  if (!plan) return null;
  const perMonth = (p: Plan) => (p.durationDays >= 60 ? Math.round((p.priceMad * 30) / p.durationDays) : null);
  const headline = score >= 14 ? "مستوى جيد! حافظ عليه حتى يوم المباراة" : score >= 10 ? "أنت قريب من المعدل، والتدريب يصنع الفرق" : "لا بأس، التدريب المنتظم هو الطريق للنجاح";

  return (
    <Modal open={open} onClose={onClose} title={paying ? `الاشتراك · ${plan.name}` : "افتح كل الامتحانات"}>
      {paying ? (
        <PaymentFlow plan={plan} onClose={onClose} />
      ) : (
        <div className="space-y-5">
          <div>
            <p className="text-lg font-bold">{headline}</p>
            <p className="mt-1 text-sm text-muted">في الحساب المجاني امتحان واحد وملخص واحد في كل تخصص. مع الاشتراك:</p>
            <ul className="mt-3 grid gap-2 text-sm">
              {[
                "كل الامتحانات في كل الوزارات والتخصصات، بما فيها المواضيع الحقيقية",
                "أسئلة جديدة في كل محاولة، مع التصحيح والشرح",
                "كل الدروس والملخصات بالخطاطات",
                "«أخطائي» لمراجعة الأسئلة التي أخطأت فيها حتى تتقنها",
              ].map((t) => (
                <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-ok" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="grid gap-2" role="radiogroup" aria-label="اختر العرض">
            {plans.map((p) => {
              const on = p.id === plan.id;
              const pm = perMonth(p);
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setChosen(p.id)}
                  className={cn("flex items-center justify-between gap-3 rounded-xl border p-3 text-start transition-colors", on ? "border-brand-600 bg-brand-50 ring-2 ring-brand-600/15" : "border-line hover:bg-subtle")}
                >
                  <span className="flex items-center gap-3">
                    <span className={cn("grid size-5 place-items-center rounded-full border-2", on ? "border-brand-600" : "border-line")}>{on && <span className="size-2.5 rounded-full bg-brand-600" />}</span>
                    <span>
                      <span className="font-semibold">{p.name}</span>
                      {p.highlighted && <span className="ms-2 rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-semibold text-white">الأكثر توفيرا</span>}
                      {pm && <span className="block text-xs text-muted">أي حوالي {pm} درهم في الشهر</span>}
                    </span>
                  </span>
                  <span className="font-bold tabular-nums">{fmtMAD(p.priceMad)}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row-reverse">
            <Button className="flex-1" onClick={() => setPaying(true)}>
              اشترك الآن <ArrowLeft className="size-4" />
            </Button>
            <Button variant="ghost" onClick={onClose}>لاحقا</Button>
          </div>
          <p className="text-center text-xs text-muted">الأداء بتحويل بنكي، ثم نرسل لك رمز التفعيل عبر الهاتف.</p>
        </div>
      )}
    </Modal>
  );
}
