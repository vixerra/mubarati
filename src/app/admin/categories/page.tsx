"use client";

import { FolderTree, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Select, Skeleton, Textarea, Toggle } from "~/components/ui";
import { TRACK_ICONS, TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Cat = RouterOutputs["admin"]["categories"][number];

export default function CategoriesPage() {
  const utils = api.useUtils();
  const { data, isLoading } = api.admin.categories.useQuery();
  const [edit, setEdit] = useState<Partial<Cat> | null>(null);
  const [del, setDel] = useState<Cat | null>(null);
  const remove = api.admin.deleteCategory.useMutation({
    onSuccess: () => { toast.success("تم حذف الشعبة"); setDel(null); void utils.admin.categories.invalidate(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <>
      <PageHeader title="التخصصات" text="كل تخصص ينتمي إلى وزارة ودرجة، ويجمع امتحاناته ودروسه." actions={<Button onClick={() => setEdit({})}><Plus className="size-4" />تخصص جديد</Button>} />
      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-20" />)}</div>
      ) : !data?.length ? (
        <EmptyState icon={<FolderTree className="size-6" />} title="لا توجد شعب" action={<Button onClick={() => setEdit({})}>أضف أول شعبة</Button>} />
      ) : (
        <Card className="divide-y divide-line">
          {data.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center gap-4 p-4">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand-600"><TrackIcon name={c.icon} className="size-5" /></span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 font-semibold">{c.name} {!c.published && <Badge>مخفية</Badge>}</p>
                <p className="truncate text-sm text-muted"><span className="font-medium text-brand-700">{c.ministry.shortName || c.ministry.name} · {c.grade.shortName || c.grade.name}</span> · /{c.slug} · {c._count.exams} امتحانات · {c._count.lessons} ملخصات</p>
              </div>
              <div className="flex gap-1">
                <Button variant="outline" size="sm" onClick={() => setEdit(c)}><Pencil className="size-4" />تعديل</Button>
                <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel(c)} aria-label="حذف"><Trash2 className="size-4" /></Button>
              </div>
            </div>
          ))}
        </Card>
      )}

      {edit && <CategoryModal cat={edit} onClose={() => setEdit(null)} />}
      <Modal
        open={!!del}
        onClose={() => setDel(null)}
        title="حذف الشعبة؟"
        footer={<><Button variant="ghost" onClick={() => setDel(null)}>إلغاء</Button><Button variant="danger" disabled={remove.isPending} onClick={() => del && remove.mutate(del.id)}>حذف نهائي</Button></>}
      >
        <p>سيتم حذف «{del?.name}» مع {del?._count.exams} امتحانات و{del?._count.lessons} ملخصات ومحاولات الطلبة المرتبطة بها. لا يمكن التراجع عن هذا. لإخفائها فقط، أوقف «منشورة» من التعديل.</p>
      </Modal>
    </>
  );
}

function CategoryModal({ cat, onClose }: { cat: Partial<Cat>; onClose: () => void }) {
  const utils = api.useUtils();
  const { data: ministries } = api.admin.ministries.useQuery();
  const { data: grades } = api.admin.grades.useQuery();
  const [f, setF] = useState({
    ministryId: cat.ministryId ?? "",
    gradeId: cat.gradeId ?? "",
    name: cat.name ?? "",
    slug: cat.slug ?? "",
    targets: cat.targets ?? "",
    salaryNote: cat.salaryNote ?? "",
    description: cat.description ?? "",
    icon: cat.icon ?? "book",
    order: String(cat.order ?? 0),
    published: cat.published ?? true,
  });
  const save = api.admin.saveCategory.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.admin.categories.invalidate(); onClose(); },
    onError: (e) => toast.error(e.data?.zodError ? "تحقق من المعرّف: حروف لاتينية صغيرة وأرقام و-" : e.message),
  });
  return (
    <Modal
      open
      onClose={onClose}
      title={cat.id ? "تعديل الشعبة" : "شعبة جديدة"}
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending || !f.ministryId || !f.gradeId} onClick={() => save.mutate({ id: cat.id, ...f, order: Number(f.order) })}>حفظ</Button></>}
    >
      <div className="grid gap-4">
        <Field label="الوزارة">
          <Select id="cat-ministry" value={f.ministryId} onChange={(e) => setF({ ...f, ministryId: e.target.value })}>
            <option value="">اختر الوزارة</option>
            {ministries?.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </Select>
        </Field>
        <Field label="الدرجة">
          <Select id="cat-grade" value={f.gradeId} onChange={(e) => setF({ ...f, gradeId: e.target.value })}>
            <option value="">اختر الدرجة</option>
            {grades?.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </Select>
        </Field>
        <Field label="اسم التخصص"><Input id="cat-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
        <div className="grid grid-cols-[1fr_100px] gap-3">
          <Field label="المعرّف في الرابط" hint="مثلا: info"><Input id="cat-slug" value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value.toLowerCase() })} dir="ltr" /></Field>
          <Field label="الترتيب"><Input id="cat-order" type="number" value={f.order} onChange={(e) => setF({ ...f, order: e.target.value })} dir="ltr" /></Field>
        </div>
        <Field label="المناصب المستهدفة" hint="تظهر تحت اسم الشعبة"><Input id="cat-targets" value={f.targets} onChange={(e) => setF({ ...f, targets: e.target.value })} /></Field>
        <Field label="ملاحظة على الأجر خاصة بهذا التخصص" hint="اختيارية؛ الأجر نفسه يأتي من الدرجة"><Input id="cat-snote" value={f.salaryNote} onChange={(e) => setF({ ...f, salaryNote: e.target.value })} /></Field>
        <Field label="وصف قصير"><Textarea id="cat-desc" rows={2} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
        <div>
          <p className="mb-2 text-sm font-medium">الأيقونة</p>
          <div className="grid grid-cols-5 gap-2">
            {Object.entries(TRACK_ICONS).map(([k, { label }]) => (
              <button key={k} type="button" title={label} onClick={() => setF({ ...f, icon: k })} className={cn("grid h-12 place-items-center rounded-xl border", f.icon === k ? "border-brand-600 bg-brand-50 text-brand-600" : "border-line hover:bg-subtle")}>
                <TrackIcon name={k} className="size-5" />
              </button>
            ))}
          </div>
        </div>
        <Toggle checked={f.published} onChange={(v) => setF({ ...f, published: v })} label="منشورة للطلبة" />
      </div>
    </Modal>
  );
}
