"use client";

import { Pencil, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, Field, Input, PageHeader, Skeleton, Textarea, Toggle } from "~/components/ui";
import { cn, fmtMAD } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Plan = RouterOutputs["admin"]["plans"][number];

export default function PlansPage() {
  const { data, isLoading } = api.admin.plans.useQuery();
  const [edit, setEdit] = useState<Partial<Plan> | null>(null);

  return (
    <>
      <PageHeader title="العروض" text="الأسعار والمدة التي تظهر في صفحة الاشتراك." actions={<Button onClick={() => setEdit({})}><Plus className="size-4" />عرض جديد</Button>} />
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2"><Skeleton className="h-48" /><Skeleton className="h-48" /></div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data?.map((p) => (
            <Card key={p.id} className={cn("flex flex-col p-5", !p.active && "opacity-60")}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="mt-1 text-2xl font-bold">{fmtMAD(p.priceMad)} <span className="text-sm font-normal text-muted">/ {p.durationDays} يوما</span></p>
                </div>
                <div className="flex gap-1">
                  {p.highlighted && <Badge tone="brand">مميز</Badge>}
                  <Badge tone={p.active ? "ok" : "neutral"}>{p.active ? "معروض" : "مخفي"}</Badge>
                </div>
              </div>
              <ul className="mt-4 flex-1 list-inside list-disc space-y-1 text-sm text-muted">
                {p.features.split("\n").filter(Boolean).map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm text-muted">
                <span>{p._count.subscriptions} اشتراكا · {p._count.codes} رمزا</span>
                <Button variant="outline" size="sm" onClick={() => setEdit(p)}><Pencil className="size-4" />تعديل</Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      {edit && <PlanModal plan={edit} onClose={() => setEdit(null)} />}
    </>
  );
}

function PlanModal({ plan, onClose }: { plan: Partial<Plan>; onClose: () => void }) {
  const utils = api.useUtils();
  const [f, setF] = useState({
    name: plan.name ?? "",
    priceMad: String(plan.priceMad ?? ""),
    durationDays: String(plan.durationDays ?? 30),
    features: plan.features ?? "",
    highlighted: plan.highlighted ?? false,
    active: plan.active ?? true,
    order: String(plan.order ?? 0),
  });
  const save = api.admin.savePlan.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.admin.plans.invalidate(); onClose(); },
    onError: (e) => toast.error(e.message),
  });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  return (
    <Modal
      open
      onClose={onClose}
      title={plan.id ? "تعديل العرض" : "عرض جديد"}
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={() => save.mutate({ id: plan.id, name: f.name, priceMad: Number(f.priceMad), durationDays: Number(f.durationDays), features: f.features, highlighted: f.highlighted, active: f.active, order: Number(f.order) })}>حفظ</Button></>}
    >
      <div className="grid gap-4">
        <Field label="الاسم"><Input id="plan-name" value={f.name} onChange={set("name")} /></Field>
        <div className="grid grid-cols-3 gap-3">
          <Field label="السعر (درهم)"><Input id="plan-price" type="number" min={0} value={f.priceMad} onChange={set("priceMad")} dir="ltr" /></Field>
          <Field label="المدة (أيام)"><Input id="plan-days" type="number" min={1} value={f.durationDays} onChange={set("durationDays")} dir="ltr" /></Field>
          <Field label="الترتيب"><Input id="plan-order" type="number" value={f.order} onChange={set("order")} dir="ltr" /></Field>
        </div>
        <Field label="المزايا" hint="ميزة في كل سطر"><Textarea id="plan-features" rows={5} value={f.features} onChange={set("features")} /></Field>
        <div className="flex flex-wrap gap-6">
          <Toggle checked={f.active} onChange={(v) => setF({ ...f, active: v })} label="معروض للطلبة" />
          <Toggle checked={f.highlighted} onChange={(v) => setF({ ...f, highlighted: v })} label="عرض مميز" />
        </div>
      </div>
    </Modal>
  );
}
