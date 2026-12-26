"use client";

import { CheckCircle2, Clock, Copy, Loader2, XCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Badge, Button, Card } from "~/components/ui";
import { fmtDate, fmtDateTime, fmtMAD } from "~/lib/utils";
import { api } from "~/trpc/react";

/** The student's bank-transfer requests and their status; an approved one can be activated in one tap. */
export function MyPayments() {
  const router = useRouter();
  const utils = api.useUtils();
  const { data } = api.billing.myPayments.useQuery();
  const redeem = api.billing.redeem.useMutation({
    onSuccess: (r) => {
      toast.success(`تم تفعيل ${r.plan} حتى ${fmtDate(r.endsAt)}`);
      void utils.billing.myPayments.invalidate();
      router.refresh();
    },
    onError: (e) => toast.error(e.message),
  });

  if (!data?.length) return null;
  return (
    <section id="payments" className="mx-auto mt-10 max-w-2xl scroll-mt-24">
      <h2 className="mb-3 text-lg font-semibold">طلبات الأداء</h2>
      <div className="space-y-3">
        {data.map((p) => (
          <Card key={p.id} className="p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                {p.status === "PENDING" ? (
                  <Clock className="size-6 shrink-0 text-warn" />
                ) : p.status === "APPROVED" ? (
                  <CheckCircle2 className="size-6 shrink-0 text-ok" />
                ) : (
                  <XCircle className="size-6 shrink-0 text-bad" />
                )}
                <div>
                  <p className="font-semibold">{p.plan.name} · {fmtMAD(p.amountMad)}</p>
                  <p className="text-sm text-muted">أُرسل {fmtDateTime(p.createdAt)}</p>
                </div>
              </div>
              <Badge tone={p.status === "PENDING" ? "warn" : p.status === "APPROVED" ? "ok" : "bad"}>
                {p.status === "PENDING" ? "قيد المراجعة" : p.status === "APPROVED" ? "مقبول" : "مرفوض"}
              </Badge>
            </div>
            {p.status === "PENDING" && <p className="mt-3 text-sm text-muted">نتحقق من التحويل، وسنرسل لك رمز التفعيل عبر الهاتف.</p>}
            {p.status === "REJECTED" && p.adminNote && <p className="mt-3 rounded-xl bg-bad-soft p-3 text-sm">السبب: {p.adminNote}</p>}
            {p.status === "APPROVED" && p.code && (
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl bg-ok-soft p-3">
                <span className="text-sm">رمزك:</span>
                <span dir="ltr" className="font-mono font-semibold tracking-wider">{p.code.code}</span>
                <button
                  type="button"
                  onClick={() => void navigator.clipboard.writeText(p.code!.code).then(() => toast.success("تم النسخ"))}
                  className="grid size-8 place-items-center rounded-lg text-muted hover:bg-white"
                  aria-label="نسخ الرمز"
                >
                  <Copy className="size-4" />
                </button>
                {p.code.usedAt ? (
                  <span className="ms-auto text-sm text-ok">مفعّل منذ {fmtDate(p.code.usedAt)}</span>
                ) : (
                  <Button size="sm" className="ms-auto" disabled={redeem.isPending} onClick={() => redeem.mutate({ code: p.code!.code })}>
                    {redeem.isPending && <Loader2 className="size-4 animate-spin" />} فعّل الآن
                  </Button>
                )}
              </div>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
