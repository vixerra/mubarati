"use client";

import { ChevronLeft, ChevronRight, Copy, Download, KeyRound, Plus, Search, Trash2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Select, Skeleton } from "~/components/ui";
import { cn, fmtDateTime, fmtMAD } from "~/lib/utils";
import { api } from "~/trpc/react";

type Status = "all" | "unused" | "used";

const copy = async (text: string, msg = "تم النسخ") => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(msg);
  } catch {
    toast.error("تعذر النسخ");
  }
};

function CodesPage() {
  const params = useSearchParams();
  const utils = api.useUtils();
  const [status, setStatus] = useState<Status>((params.get("status") as Status) ?? "all");
  const [planId, setPlanId] = useState("");
  const [q, setQ] = useState("");
  const [debounced, setDebounced] = useState("");
  const [page, setPage] = useState(1);
  const [genOpen, setGenOpen] = useState(false);
  const [generated, setGenerated] = useState<string[] | null>(null);

  useEffect(() => {
    const t = setTimeout(() => { setDebounced(q.trim()); setPage(1); }, 250);
    return () => clearTimeout(t);
  }, [q]);

  const { data: plans } = api.admin.plans.useQuery();
  const { data, isLoading } = api.admin.codes.useQuery({ status, planId: planId || undefined, q: debounced || undefined, page }, { placeholderData: (p) => p });
  const del = api.admin.deleteCode.useMutation({
    onSuccess: () => { toast.success("تم حذف الرمز"); void utils.admin.codes.invalidate(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <>
      <PageHeader
        title="رموز التفعيل"
        text="أنشئ رموزا تبيعها للطلبة (تحويل بنكي، وكالات تحويل الأموال...) ويفعّلون بها اشتراكهم."
        actions={<Button onClick={() => setGenOpen(true)}><Plus className="size-4" />إنشاء رموز</Button>}
      />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-52 flex-1">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <Input id="code-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث برمز أو ملاحظة" className="ps-10" />
        </div>
        <Select id="code-plan" value={planId} onChange={(e) => { setPlanId(e.target.value); setPage(1); }} className="w-auto">
          <option value="">كل العروض</option>
          {plans?.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </Select>
        <div className="flex gap-1 rounded-xl bg-subtle p-1">
          {([["all", "الكل"], ["unused", "متاحة"], ["used", "مستعملة"]] as [Status, string][]).map(([k, l]) => (
            <button key={k} onClick={() => { setStatus(k); setPage(1); }} className={cn("h-9 rounded-lg px-3 text-sm", status === k ? "bg-surface font-semibold shadow-sm" : "text-muted hover:text-ink")}>{l}</button>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden">
        {isLoading ? (
          <div className="space-y-2 p-4">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-11" />)}</div>
        ) : !data?.rows.length ? (
          <div className="p-6"><EmptyState icon={<KeyRound className="size-6" />} title="لا توجد رموز" text="أنشئ دفعة رموز لعرض معين." action={<Button onClick={() => setGenOpen(true)}>إنشاء رموز</Button>} /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-line bg-subtle/50 text-xs text-muted">
                <tr>
                  <th className="px-4 py-3 text-start font-medium">الرمز</th>
                  <th className="px-4 py-3 text-start font-medium">العرض</th>
                  <th className="px-4 py-3 text-start font-medium">الحالة</th>
                  <th className="hidden px-4 py-3 text-start font-medium lg:table-cell">ملاحظة</th>
                  <th className="w-24" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.rows.map((c) => (
                  <tr key={c.id} className="hover:bg-subtle/50">
                    <td className="px-4 py-2.5 font-mono font-medium tracking-wide" dir="ltr">{c.code}</td>
                    <td className="px-4 py-2.5">{c.plan.name} <span className="text-muted">· {fmtMAD(c.plan.priceMad)}</span></td>
                    <td className="px-4 py-2.5">
                      {c.usedAt ? (
                        <div><Badge tone="neutral">مستعمل</Badge><p className="mt-0.5 text-xs text-muted">{c.usedBy?.name ?? c.usedBy?.email ?? "—"} · {fmtDateTime(c.usedAt)}</p></div>
                      ) : (
                        <Badge tone="ok">متاح</Badge>
                      )}
                    </td>
                    <td className="hidden px-4 py-2.5 text-muted lg:table-cell">{c.note ?? ""}</td>
                    <td className="px-2 py-2.5">
                      <div className="flex justify-end gap-1">
                        <Button variant="ghost" size="sm" onClick={() => void copy(c.code)} aria-label="نسخ"><Copy className="size-4" /></Button>
                        {!c.usedAt && (
                          <Button variant="ghost" size="sm" className="text-bad" aria-label="حذف" onClick={() => del.mutate(c.id)}><Trash2 className="size-4" /></Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {data && data.pages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="السابق"><ChevronRight className="size-4" /></Button>
          <span className="text-sm text-muted tabular-nums">{page} / {data.pages}</span>
          <Button variant="outline" size="sm" disabled={page >= data.pages} onClick={() => setPage(page + 1)} aria-label="التالي"><ChevronLeft className="size-4" /></Button>
        </div>
      )}

      {genOpen && (
        <GenerateModal
          plans={plans ?? []}
          onClose={() => setGenOpen(false)}
          onDone={(codes) => { setGenOpen(false); setGenerated(codes); void utils.admin.codes.invalidate(); void utils.admin.stats.invalidate(); }}
        />
      )}
      <Modal
        open={!!generated}
        onClose={() => setGenerated(null)}
        title={`الرموز الجديدة (${generated?.length ?? 0})`}
        footer={
          <>
            <Button variant="outline" onClick={() => {
              const blob = new Blob(["code\n" + (generated ?? []).join("\n")], { type: "text/csv" });
              const a = document.createElement("a");
              a.href = URL.createObjectURL(blob);
              a.download = `codes-${Date.now()}.csv`;
              a.click();
              URL.revokeObjectURL(a.href);
            }}><Download className="size-4" />تنزيل CSV</Button>
            <Button onClick={() => void copy((generated ?? []).join("\n"), "تم نسخ كل الرموز")}><Copy className="size-4" />نسخ الكل</Button>
          </>
        }
      >
        <div className="grid max-h-80 grid-cols-2 gap-2 overflow-y-auto font-mono text-sm" dir="ltr">
          {generated?.map((c) => <span key={c} className="rounded-lg bg-subtle px-3 py-2 text-center">{c}</span>)}
        </div>
      </Modal>
    </>
  );
}

function GenerateModal({ plans, onClose, onDone }: { plans: { id: string; name: string; priceMad: number }[]; onClose: () => void; onDone: (c: string[]) => void }) {
  const [planId, setPlanId] = useState(plans[0]?.id ?? "");
  const [count, setCount] = useState("10");
  const [note, setNote] = useState("");
  const gen = api.admin.generateCodes.useMutation({ onSuccess: onDone, onError: (e) => toast.error(e.message) });
  const n = Number(count);
  const plan = plans.find((p) => p.id === planId);
  return (
    <Modal
      open
      onClose={onClose}
      title="إنشاء رموز تفعيل"
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={!planId || !(n >= 1 && n <= 500) || gen.isPending} onClick={() => gen.mutate({ planId, count: n, note })}>إنشاء</Button></>}
    >
      <div className="grid gap-4">
        <Field label="العرض">
          <Select id="gen-plan" value={planId} onChange={(e) => setPlanId(e.target.value)}>
            {plans.map((p) => <option key={p.id} value={p.id}>{p.name} · {fmtMAD(p.priceMad)}</option>)}
          </Select>
        </Field>
        <Field label="عدد الرموز" hint={plan && n > 0 ? `القيمة الإجمالية عند البيع: ${fmtMAD(plan.priceMad * n)}` : "من 1 إلى 500"}>
          <Input id="gen-count" type="number" min={1} max={500} value={count} onChange={(e) => setCount(e.target.value)} dir="ltr" />
        </Field>
        <Field label="ملاحظة" hint="مثلا: دفعة وكالة الدار البيضاء، أو اسم الموزع">
          <Input id="gen-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={120} />
        </Field>
      </div>
    </Modal>
  );
}

export default function Page() {
  return <Suspense><CodesPage /></Suspense>;
}
