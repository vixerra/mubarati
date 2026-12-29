"use client";

import { Pencil, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, Field, Input, PageHeader, Select, Skeleton, Textarea, Toggle } from "~/components/ui";
import { fmtDate } from "~/lib/concours";
import { cn, fmtMAD } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Plan = RouterOutputs["admin"]["plans"][number];

export default function PlansPage() {
  const { data, isLoading } = api.admin.plans.useQuery();
  const [edit, setEdit] = useState<Partial<Plan> | null>(null);

  return (
    <>
      <PageHeader title="العروض" text="الاشتراكات الكاملة تفتح كل التخصصات. «باس المباراة» يفتح تخصصات مباراة واحدة فقط، حتى اليوم الموالي لتاريخ الكتابي." actions={<Button onClick={() => setEdit({})}><Plus className="size-4" />عرض جديد</Button>} />
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2"><Skeleton className="h-48" /><Skeleton className="h-48" /></div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data?.map((p) => (
            <Card key={p.id} className={cn("flex flex-col p-5", !p.active && "opacity-60")}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="mt-1 text-2xl font-bold">{fmtMAD(p.priceMad)} <span className="text-sm font-normal text-muted">/ {p.concours?.examDate ? `حتى ${fmtDate(p.concours.examDate)}` : `${p.durationDays} يوما`}</span></p>
                  {p.concours && <p className="mt-1 text-sm text-brand-700">باس: {p.concours.title} · {p.concours._count.specialties} تخصصات</p>}
                </div>
                <div className="flex gap-1">
                  {p.concours && <Badge tone="warn">باس مباراة</Badge>}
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
    concoursId: plan.concoursId ?? "",
  });
  const { data: concours } = api.admin.passConcours.useQuery();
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
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={() => save.mutate({ id: plan.id, name: f.name, priceMad: Number(f.priceMad), durationDays: Number(f.durationDays), features: f.features, highlighted: f.highlighted, active: f.active, order: Number(f.order), concoursId: f.concoursId || null })}>حفظ</Button></>}
    >
      <div className="grid gap-4">
        <Field label="الاسم"><Input id="plan-name" value={f.name} onChange={set("name")} /></Field>
        <div className="grid grid-cols-3 gap-3">
          <Field label="السعر (درهم)"><Input id="plan-price" type="number" min={0} value={f.priceMad} onChange={set("priceMad")} dir="ltr" /></Field>
          <Field label="المدة (أيام)"><Input id="plan-days" type="number" min={1} value={f.durationDays} onChange={set("durationDays")} dir="ltr" /></Field>
          <Field label="الترتيب"><Input id="plan-order" type="number" value={f.order} onChange={set("order")} dir="ltr" /></Field>
        </div>
        <Field label="نوع العرض" hint="اختر مباراة لتحويل العرض إلى باس: يفتح تخصصاتها فقط، وينتهي في اليوم الموالي للكتابي (أو بعد المدة إن لم يحدد التاريخ).">
          <Select value={f.concoursId} onChange={(e) => setF({ ...f, concoursId: e.target.value })}>
            <option value="">اشتراك كامل (كل التخصصات)</option>
            {concours?.map((c) => <option key={c.id} value={c.id}>باس: {c.title}{c.examDate ? ` · ${fmtDate(c.examDate)}` : ""} ({c._count.specialties} تخصصات)</option>)}
          </Select>
        </Field>
        <Field label="المزايا" hint="ميزة في كل سطر"><Textarea id="plan-features" rows={5} value={f.features} onChange={set("features")} /></Field>
        <div className="flex flex-wrap gap-6">
          <Toggle checked={f.active} onChange={(v) => setF({ ...f, active: v })} label="معروض للطلبة" />
          <Toggle checked={f.highlighted} onChange={(v) => setF({ ...f, highlighted: v })} label="عرض مميز" />
        </div>
      </div>
    </Modal>
  );
}
