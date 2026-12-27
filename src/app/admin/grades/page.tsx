"use client";

import { GraduationCap, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Skeleton, Textarea, Toggle } from "~/components/ui";
import { TRACK_ICONS, TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Gr = RouterOutputs["admin"]["grades"][number];

export default function GradesPage() {
  const utils = api.useUtils();
  const { data, isLoading } = api.admin.grades.useQuery();
  const [edit, setEdit] = useState<Partial<Gr> | null>(null);
  const [del, setDel] = useState<Gr | null>(null);
  const remove = api.admin.deleteGrade.useMutation({
    onSuccess: () => { toast.success("تم حذف الدرجة"); setDel(null); void utils.admin.grades.invalidate(); },
    onError: (e) => { toast.error(e.message); setDel(null); },
  });

  return (
    <>
      <PageHeader title="الدرجات" text="المناصب التي تستهدفها المباريات: تقنيون، مهندسون، متصرفون... كل تخصص يرتبط بدرجة." actions={<Button onClick={() => setEdit({})}><Plus className="size-4" />درجة جديدة</Button>} />
      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-20" />)}</div>
      ) : !data?.length ? (
        <EmptyState icon={<GraduationCap className="size-6" />} title="لا توجد درجات" action={<Button onClick={() => setEdit({})}>أضف أول درجة</Button>} />
      ) : (
        <Card className="divide-y divide-line">
          {data.map((g) => (
            <div key={g.id} className="flex flex-wrap items-center gap-4 p-4">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-600 text-white"><TrackIcon name={g.icon} className="size-5" /></span>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 font-semibold">{g.name} {!g.published && <Badge>مخفية</Badge>}</p>
                <p className="truncate text-sm text-muted">{g.scale} · {g._count.specialties} تخصصات · {g.diploma}</p>
              </div>
              <div className="flex gap-1">
                <Link href={`/grades/${g.slug}`} target="_blank" className="inline-flex h-9 items-center rounded-lg px-3 text-sm text-muted hover:bg-subtle">عرض</Link>
                <Button variant="outline" size="sm" onClick={() => setEdit(g)}><Pencil className="size-4" />تعديل</Button>
                <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel(g)} aria-label="حذف"><Trash2 className="size-4" /></Button>
              </div>
            </div>
          ))}
        </Card>
      )}

      {edit && <GradeModal grade={edit} onClose={() => setEdit(null)} />}
      <Modal
        open={!!del}
        onClose={() => setDel(null)}
        title="حذف الدرجة؟"
        footer={<><Button variant="ghost" onClick={() => setDel(null)}>إلغاء</Button><Button variant="danger" disabled={remove.isPending} onClick={() => del && remove.mutate(del.id)}>حذف</Button></>}
      >
        <p>{del?._count.specialties ? `هذه الدرجة مرتبطة بـ ${del._count.specialties} تخصصات، ولن يُسمح بحذفها قبل نقلها.` : `سيتم حذف «${del?.name}».`} لإخفائها فقط، أوقف «منشورة» من التعديل.</p>
      </Modal>
    </>
  );
}

function GradeModal({ grade, onClose }: { grade: Partial<Gr>; onClose: () => void }) {
  const utils = api.useUtils();
  const [f, setF] = useState({
    name: grade.name ?? "",
    shortName: grade.shortName ?? "",
    slug: grade.slug ?? "",
    scale: grade.scale ?? "",
    diploma: grade.diploma ?? "",
    salaryMin: String(grade.salaryMin ?? 0),
    salaryMax: String(grade.salaryMax ?? 0),
    salaryNote: grade.salaryNote ?? "",
    description: grade.description ?? "",
    icon: grade.icon ?? "wrench",
    order: String(grade.order ?? 0),
    published: grade.published ?? true,
  });
  const save = api.admin.saveGrade.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.admin.grades.invalidate(); onClose(); },
    onError: (e) => toast.error(e.data?.zodError ? "تحقق من الحقول: الاسم والمعرّف (حروف لاتينية صغيرة وأرقام و-)" : e.message),
  });
  return (
    <Modal
      open
      onClose={onClose}
      title={grade.id ? "تعديل الدرجة" : "درجة جديدة"}
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={() => save.mutate({ id: grade.id, ...f, order: Number(f.order), salaryMin: Number(f.salaryMin) || 0, salaryMax: Number(f.salaryMax) || 0 })}>حفظ</Button></>}
    >
      <div className="grid gap-4">
        <Field label="الاسم الكامل"><Input id="gr-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="تقني من الدرجة الثالثة" /></Field>
        <div className="grid grid-cols-[1fr_1fr_90px] gap-3">
          <Field label="اسم مختصر"><Input id="gr-short" value={f.shortName} onChange={(e) => setF({ ...f, shortName: e.target.value })} placeholder="تقني د3" /></Field>
          <Field label="المعرّف في الرابط"><Input id="gr-slug" value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value.toLowerCase() })} dir="ltr" placeholder="tech3" /></Field>
          <Field label="الترتيب"><Input id="gr-order" type="number" value={f.order} onChange={(e) => setF({ ...f, order: e.target.value })} dir="ltr" /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="السلم"><Input id="gr-scale" value={f.scale} onChange={(e) => setF({ ...f, scale: e.target.value })} placeholder="السلم 9" /></Field>
          <Field label="الشهادة المطلوبة غالبا"><Input id="gr-dip" value={f.diploma} onChange={(e) => setF({ ...f, diploma: e.target.value })} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="الأجر الصافي: الرتبة الأولى (درهم)" hint="0 = غير معروف"><Input id="gr-smin" type="number" value={f.salaryMin} onChange={(e) => setF({ ...f, salaryMin: e.target.value })} dir="ltr" /></Field>
          <Field label="الأجر الصافي: آخر رتبة (درهم)"><Input id="gr-smax" type="number" value={f.salaryMax} onChange={(e) => setF({ ...f, salaryMax: e.target.value })} dir="ltr" /></Field>
        </div>
        <Field label="ملاحظة على الأجر" hint="اختيارية، تظهر تحت الأجر في صفحة التخصص"><Input id="gr-snote" value={f.salaryNote} onChange={(e) => setF({ ...f, salaryNote: e.target.value })} /></Field>
        <Field label="وصف قصير"><Textarea id="gr-desc" rows={2} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
        <div>
          <p className="mb-2 text-sm font-medium">الأيقونة</p>
          <div className="grid grid-cols-7 gap-2">
            {Object.entries(TRACK_ICONS).map(([k, { label }]) => (
              <button key={k} type="button" title={label} onClick={() => setF({ ...f, icon: k })} className={cn("grid h-11 place-items-center rounded-xl border", f.icon === k ? "border-brand-600 bg-brand-50 text-brand-600" : "border-line hover:bg-subtle")}>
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
