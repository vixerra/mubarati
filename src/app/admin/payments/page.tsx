"use client";

import { BellRing, Check, Copy, ExternalLink, FileText, Landmark, Loader2, MessageCircle, Phone, Plus, Receipt, Send, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { ClientPager } from "~/components/client-pager";
import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Skeleton, Textarea } from "~/components/ui";
import { cn, fmtDateTime, fmtMAD } from "~/lib/utils";
import { api } from "~/trpc/react";

type Status = "PENDING" | "APPROVED" | "REJECTED";
type Account = { bank: string; holder: string; rib: string };

const fmtRib = (rib: string) => `${rib.slice(0, 3)} ${rib.slice(3, 6)} ${rib.slice(6, 22)} ${rib.slice(22)}`;
const intlPhone = (p: string) => "212" + p.replace(/^0/, "");
const couponMessage = (name: string, plan: string, code: string) =>
  `السلام عليكم${name ? ` ${name}` : ""}،\nتم التحقق من أدائك لاشتراك «${plan}» في مباراتي.\nرمز التفعيل: ${code}\nأدخله في صفحة الأسعار (أو اضغط «فعّل الآن» هناك) ليُفتح كل المحتوى.\nبالتوفيق في مباراتك!`;

const copy = async (text: string, msg = "تم النسخ") => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(msg);
  } catch {
    toast.error("تعذر النسخ");
  }
};

/** Links the admin's Telegram so each new receipt arrives on the phone with Approve / Reject buttons. */
function TelegramCard() {
  const utils = api.useUtils();
  const { data } = api.admin.telegramStatus.useQuery();
  const link = api.admin.linkTelegram.useMutation({
    onSuccess: (r) => {
      toast.success(`تم الربط مع ${r.name}`);
      void utils.admin.telegramStatus.invalidate();
    },
    onError: (e) => toast.error(e.message, { duration: 10_000 }),
  });
  if (!data) return null;
  return (
    <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
      <span className={cn("grid size-12 shrink-0 place-items-center rounded-2xl", data.linked ? "bg-ok-soft text-ok" : "bg-brand-50 text-brand-600")}>
        <BellRing className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">إشعارات تيليغرام</p>
        {data.linked ? (
          <p className="text-sm text-muted">مربوط مع <b className="text-ink">{data.linked}</b>: كل وصل جديد يصلك على الهاتف مع زرّي القبول والرفض.</p>
        ) : data.configured ? (
          <p className="text-sm text-muted">أرسل <b>/start</b> إلى البوت الخاص بك على تيليغرام، ثم اضغط «ربط».</p>
        ) : (
          <p className="text-sm text-muted">أنشئ بوتا عبر <b>@BotFather</b>، وأضف رمزه في Vercel باسم <code className="rounded bg-subtle px-1">TELEGRAM_BOT_TOKEN</code> ثم أعد النشر.</p>
        )}
      </div>
      {data.configured && (
        <Button onClick={() => link.mutate()} disabled={link.isPending} variant={data.linked ? "outline" : undefined} className="shrink-0">
          {link.isPending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          {data.linked ? "إعادة الربط" : "ربط"}
        </Button>
      )}
    </Card>
  );
}

function BankSettings() {
  const utils = api.useUtils();
  const { data, isLoading } = api.admin.paymentSettings.useQuery();
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!data) return;
    setAccounts(data.accounts.length ? data.accounts : [{ bank: "التجاري وفا بنك", holder: "", rib: "" }]);
    setInstructions(data.instructions);
  }, [data]);
  const save = api.admin.savePaymentSettings.useMutation({
    onSuccess: () => {
      toast.success("تم حفظ معلومات الأداء");
      void utils.admin.paymentSettings.invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const set = (i: number, k: keyof Account, v: string) => {
    setAccounts((a) => a.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
    setErrors((e) => ({ ...e, [`${i}.${k}`]: "" }));
  };
  const submit = () => {
    const e: Record<string, string> = {};
    accounts.forEach((a, i) => {
      if (a.bank.trim().length < 2) e[`${i}.bank`] = "اسم البنك مطلوب";
      if (a.holder.trim().length < 2) e[`${i}.holder`] = "اسم المستفيد مطلوب";
      if (a.rib.replace(/\D/g, "").length !== 24) e[`${i}.rib`] = "الـRIB يتكون من 24 رقما";
    });
    setErrors(e);
    if (Object.values(e).some(Boolean)) return;
    save.mutate({ accounts: accounts.map((a) => ({ ...a, rib: a.rib.replace(/\D/g, "") })), instructions });
  };

  if (isLoading) return <Skeleton className="h-64" />;
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-center gap-2">
        <Landmark className="size-5 text-brand-600" />
        <h2 className="font-semibold">الحسابات البنكية المعروضة للمشتركين</h2>
      </div>
      <div className="space-y-4">
        {accounts.map((a, i) => (
          <div key={i} className="grid grid-cols-1 gap-3 rounded-xl border border-line p-4 sm:grid-cols-[1fr_1fr_auto]">
            <Field label="البنك" error={errors[`${i}.bank`]}>
              <Input value={a.bank} onChange={(e) => set(i, "bank", e.target.value)} placeholder="التجاري وفا بنك" />
            </Field>
            <Field label="اسم المستفيد (كما في الحساب)" error={errors[`${i}.holder`]}>
              <Input value={a.holder} onChange={(e) => set(i, "holder", e.target.value)} />
            </Field>
            <div className="flex items-end">
              <Button
                variant="ghost"
                aria-label="حذف الحساب"
                onClick={() => setAccounts((x) => x.filter((_, j) => j !== i))}
                disabled={accounts.length === 1}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
            <Field label="RIB (24 رقما)" error={errors[`${i}.rib`]} className="sm:col-span-3">
              <Input value={a.rib} onChange={(e) => set(i, "rib", e.target.value)} dir="ltr" inputMode="numeric" className="font-mono text-start" placeholder="007 780 0001234567890123 45" />
            </Field>
          </div>
        ))}
        {accounts.length < 4 && (
          <Button variant="outline" size="sm" onClick={() => setAccounts((a) => [...a, { bank: "", holder: "", rib: "" }])}>
            <Plus className="size-4" /> إضافة حساب
          </Button>
        )}
        <Field label="تعليمات إضافية (اختياري)" hint="مثال: اكتب بريدك الإلكتروني في خانة سبب التحويل.">
          <Textarea rows={2} value={instructions} maxLength={500} onChange={(e) => setInstructions(e.target.value)} />
        </Field>
        <div className="flex justify-end">
          <Button onClick={submit} disabled={save.isPending}>
            {save.isPending && <Loader2 className="size-4 animate-spin" />} حفظ
          </Button>
        </div>
      </div>
    </Card>
  );
}

type Approved = { code: string; phone: string; plan: string; name: string };

function ApprovedModal({ result, onClose }: { result: Approved | null; onClose: () => void }) {
  if (!result) return null;
  const msg = couponMessage(result.name, result.plan, result.code);
  return (
    <Modal open onClose={onClose} title="تم قبول الأداء">
      <div className="space-y-4">
        <div className="rounded-2xl bg-ok-soft p-4 text-center">
          <p className="text-sm text-muted">رمز التفعيل الجديد</p>
          <p dir="ltr" className="mt-1 font-mono text-2xl font-bold tracking-wider">{result.code}</p>
        </div>
        <p className="text-sm text-muted">
          أرسل الرمز إلى <span dir="ltr" className="font-semibold text-ink">{result.phone}</span>. يظهر أيضا للمشترك في صفحة الأسعار.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <a
            href={`https://wa.me/${intlPhone(result.phone)}?text=${encodeURIComponent(msg)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 font-medium text-white hover:opacity-90"
          >
            <MessageCircle className="size-4" /> واتساب
          </a>
          <a
            href={`sms:${result.phone}?body=${encodeURIComponent(msg)}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line px-4 font-medium hover:bg-subtle"
          >
            <Phone className="size-4" /> رسالة SMS
          </a>
          <Button variant="outline" onClick={() => void copy(msg, "تم نسخ الرسالة")}>
            <Copy className="size-4" /> نسخ الرسالة
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function Requests() {
  const utils = api.useUtils();
  const [status, setStatus] = useState<Status>("PENDING");
  const [page, setPage] = useState(1);
  const { data, isLoading } = api.admin.payments.useQuery({ status, page });
  const [approved, setApproved] = useState<Approved | null>(null);
  const [rejecting, setRejecting] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [reasonErr, setReasonErr] = useState("");

  const refresh = () => {
    void utils.admin.payments.invalidate();
    void utils.admin.pendingPayments.invalidate();
  };
  const approve = api.admin.approvePayment.useMutation({
    onSuccess: (r) => {
      setApproved(r);
      refresh();
    },
    onError: (e) => toast.error(e.message),
  });
  const reject = api.admin.rejectPayment.useMutation({
    onSuccess: () => {
      toast.success("تم رفض الطلب");
      setRejecting(null);
      setReason("");
      refresh();
    },
    onError: (e) => toast.error(e.message),
  });

  const tabs: { k: Status; label: string }[] = [
    { k: "PENDING", label: "قيد المراجعة" },
    { k: "APPROVED", label: "مقبولة" },
    { k: "REJECTED", label: "مرفوضة" },
  ];

  return (
    <div>
      <div className="mb-4 flex gap-1 overflow-x-auto rounded-xl bg-subtle p-1">
        {tabs.map((t) => (
          <button
            key={t.k}
            onClick={() => {
              setStatus(t.k);
              setPage(1);
            }}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium",
              status === t.k ? "bg-surface shadow-sm" : "text-muted hover:text-ink",
            )}
          >
            {t.label}
            <span className={cn("rounded-full px-2 text-xs", t.k === "PENDING" && (data?.count.PENDING ?? 0) > 0 ? "bg-warn text-white" : "bg-line text-muted")}>
              {data?.count[t.k] ?? 0}
            </span>
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3"><Skeleton className="h-36" /><Skeleton className="h-36" /></div>
      ) : !data?.rows.length ? (
        <EmptyState icon={<Receipt className="size-6" />} title="لا توجد طلبات" text={status === "PENDING" ? "ستظهر هنا وصولات التحويل التي يرسلها المشتركون." : undefined} />
      ) : (
        <div className="space-y-3">
          {data.rows.map((p) => (
            <Card key={p.id} className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[96px_1fr]">
              <a
                href={`/api/payments/${p.id}/receipt`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block size-24 overflow-hidden rounded-xl border border-line bg-subtle"
                aria-label="فتح الوصل"
              >
                {p.receiptMime.startsWith("image/") ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/api/payments/${p.id}/receipt`} alt="وصل التحويل" loading="lazy" className="size-full object-cover" />
                ) : (
                  <span className="grid size-full place-items-center text-muted"><FileText className="size-8" /><span className="sr-only">PDF</span></span>
                )}
                <span className="absolute inset-0 grid place-items-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <ExternalLink className="size-5" />
                </span>
              </a>
              <div className="min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-semibold">{p.user.name || p.user.email}</p>
                    <p className="truncate text-sm text-muted" dir="ltr">{p.user.email}</p>
                  </div>
                  <p className="text-lg font-bold">{fmtMAD(p.amountMad)}</p>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                  <span>{p.plan.name}</span>
                  <a href={`tel:${p.phone}`} dir="ltr" className="font-medium text-ink hover:text-brand-600">{p.phone}</a>
                  {p.payerName && <span>المحوِّل: {p.payerName}</span>}
                  <span>{fmtDateTime(p.createdAt)}</span>
                </div>
                {p.amountMad !== p.plan.priceMad && (
                  <p className="mt-2 text-xs text-warn">تغيّر ثمن العرض بعد الطلب (الثمن الحالي {fmtMAD(p.plan.priceMad)}).</p>
                )}

                {p.status === "PENDING" && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" disabled={approve.isPending} onClick={() => approve.mutate({ id: p.id })}>
                      {approve.isPending && approve.variables?.id === p.id ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
                      قبول وإنشاء الرمز
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => { setRejecting(p.id); setReason(""); setReasonErr(""); }}>
                      <X className="size-4" /> رفض
                    </Button>
                  </div>
                )}
                {p.status === "APPROVED" && p.code && (
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                    <Badge tone="ok">مقبول {fmtDateTime(p.reviewedAt)}</Badge>
                    <span dir="ltr" className="font-mono font-semibold">{p.code.code}</span>
                    <Badge tone={p.code.usedAt ? "ok" : "warn"}>{p.code.usedAt ? "مفعّل" : "لم يُفعّل بعد"}</Badge>
                    <a
                      href={`https://wa.me/${intlPhone(p.phone)}?text=${encodeURIComponent(couponMessage(p.user.name ?? "", p.plan.name, p.code.code))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#128C7E] hover:underline"
                    >
                      <MessageCircle className="size-4" /> إعادة الإرسال
                    </a>
                  </div>
                )}
                {p.status === "REJECTED" && (
                  <p className="mt-3 rounded-lg bg-bad-soft p-2 text-sm">مرفوض {fmtDateTime(p.reviewedAt)}: {p.adminNote}</p>
                )}
              </div>
            </Card>
          ))}
          <ClientPager page={page} pages={data.pages} setPage={setPage} total={data.total} from={(page - 1) * 20 + 1} to={(page - 1) * 20 + data.rows.length} />
        </div>
      )}

      <ApprovedModal result={approved} onClose={() => setApproved(null)} />
      <Modal
        open={!!rejecting}
        onClose={() => setRejecting(null)}
        title="رفض الطلب"
        footer={
          <>
            <Button variant="outline" onClick={() => setRejecting(null)}>إلغاء</Button>
            <Button
              variant="danger"
              disabled={reject.isPending}
              onClick={() => {
                if (reason.trim().length < 3) return setReasonErr("اكتب سبب الرفض ليراه المشترك");
                reject.mutate({ id: rejecting!, reason });
              }}
            >
              {reject.isPending && <Loader2 className="size-4 animate-spin" />} رفض
            </Button>
          </>
        }
      >
        <Field label="سبب الرفض (يظهر للمشترك)" error={reasonErr}>
          <Textarea
            rows={3}
            value={reason}
            maxLength={300}
            placeholder="مثال: الوصل غير واضح، أو المبلغ ناقص."
            onChange={(e) => { setReason(e.target.value); setReasonErr(""); }}
          />
        </Field>
      </Modal>
    </div>
  );
}

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="الأداءات" text="وصولات التحويل البنكي: تحقق منها، أنشئ رمز التفعيل وأرسله إلى هاتف المشترك." />
      <TelegramCard />
      <Requests />
      <BankSettings />
    </div>
  );
}
