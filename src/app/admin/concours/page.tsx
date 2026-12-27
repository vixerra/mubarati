"use client";

import { CalendarCheck, Copy, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Select, Skeleton, Textarea, Toggle } from "~/components/ui";
import { concoursStatus, FIELDS, fmtDate, LEVELS, shareText, splitKeys } from "~/lib/concours";
import { SITE_URL } from "~/lib/site";
import { cn } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Row = RouterOutputs["concours"]["adminList"][number];

const STATUS = { open: { label: "الترشيح مفتوح", tone: "ok" }, upcoming: { label: "قادمة", tone: "brand" }, past: { label: "منتهية", tone: "neutral" } } as const;
/** Date → YYYY-MM-DD in Morocco time, for <input type="date"> */
const ymd = (d: Date | string | null | undefined) => (d ? new Date(new Date(d).getTime() + 3_600_000).toISOString().slice(0, 10) : "");

export default function ConcoursAdmin() {
  const utils = api.useUtils();
  const { data, isLoading } = api.concours.adminList.useQuery();
  const [edit, setEdit] = useState<Partial<Row> | null>(null);
  const [del, setDel] = useState<Row | null>(null);
  // ?edit=<id> opens that notice (used by the emploi-public import)
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("edit");
    const row = id && data?.find((c) => c.id === id);
    if (row) {
      setEdit(row);
      window.history.replaceState(null, "", "/admin/concours");
    }
  }, [data]);
  const remove = api.concours.delete.useMutation({
    onSuccess: () => { toast.success("تم الحذف"); setDel(null); void utils.concours.adminList.invalidate(); },
    onError: (e) => toast.error(e.message),
  });

  const copy = async (c: Row) => {
    await navigator.clipboard.writeText(shareText(c, SITE_URL));
    toast.success("نُسخ نص الإعلان: الصقه في مجموعة واتساب");
  };

  return (
    <>
      <PageHeader
        title="المباريات"
        text="إعلانات المباريات: التواريخ، الشروط، الوثائق والتخصصات للتحضير. تظهر في صفحة «المباريات» وفي لوحة الطلبة المعنيين."
        actions={<Button onClick={() => setEdit({})}><Plus className="size-4" />مباراة جديدة</Button>}
      />
      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-20" />)}</div>
      ) : !data?.length ? (
        <EmptyState icon={<CalendarCheck className="size-6" />} title="لا توجد مباريات" action={<Button onClick={() => setEdit({})}>أضف أول مباراة</Button>} />
      ) : (
        <Card className="divide-y divide-line">
          {data.map((c) => {
            const st = STATUS[concoursStatus(c)];
            return (
              <div key={c.id} className="flex flex-wrap items-center gap-4 p-4">
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-semibold">
                    {c.title} <Badge tone={st.tone}>{st.label}</Badge> {!c.published && <Badge>مخفية</Badge>}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {c.ministry.shortName || c.ministry.name}
                    {c.grade && ` · ${c.grade.shortName}`}
                    {c.posts > 0 && ` · ${c.posts} منصبا`}
                    {c.deadline && ` · آخر أجل ${fmtDate(c.deadline)}`}
                    {c.examDate && ` · الامتحان ${fmtDate(c.examDate)}`}
                    {` · ${c.specialties.length} تخصصات · ${c._count.followers} متابعا`}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Link href={`/concours/${c.slug}`} target="_blank" className="inline-flex h-9 items-center rounded-lg px-3 text-sm text-muted hover:bg-subtle">عرض</Link>
                  <Button variant="ghost" size="sm" onClick={() => void copy(c)} title="نسخ نص واتساب"><Copy className="size-4" />واتساب</Button>
                  <Button variant="outline" size="sm" onClick={() => setEdit(c)}><Pencil className="size-4" />تعديل</Button>
                  <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel(c)} aria-label="حذف"><Trash2 className="size-4" /></Button>
                </div>
              </div>
            );
          })}
        </Card>
      )}

      {edit && <ConcoursModal row={edit} onClose={() => setEdit(null)} />}
      <Modal
        open={!!del}
        onClose={() => setDel(null)}
        title="حذف المباراة؟"
        footer={<><Button variant="ghost" onClick={() => setDel(null)}>إلغاء</Button><Button variant="danger" disabled={remove.isPending} onClick={() => del && remove.mutate(del.id)}>حذف</Button></>}
      >
        <p>سيتم حذف «{del?.title}» وإزالتها من لوحات {del?._count.followers ?? 0} متابعا. لإخفائها فقط، أوقف «منشورة» من التعديل.</p>
      </Modal>
    </>
  );
}

function Chips({ options, value, onChange }: { options: readonly { key: string; label: string }[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => {
        const on = value.includes(o.key);
        return (
          <button
            key={o.key}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((x) => x !== o.key) : [...value, o.key])}
            className={cn("rounded-full border px-3 py-1.5 text-sm", on ? "border-brand-600 bg-brand-50 text-brand-700" : "border-line hover:bg-subtle")}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function ConcoursModal({ row, onClose }: { row: Partial<Row>; onClose: () => void }) {
  const utils = api.useUtils();
  const ministries = api.admin.ministries.useQuery();
  const grades = api.admin.grades.useQuery();
  const categories = api.admin.categories.useQuery();
  const [f, setF] = useState({
    title: row.title ?? "",
    slug: row.slug ?? "",
    organizer: row.organizer ?? "",
    ministryId: row.ministryId ?? "",
    gradeId: row.gradeId ?? "",
    posts: String(row.posts ?? 0),
    levels: splitKeys(row.levels ?? ""),
    fields: splitKeys(row.fields ?? ""),
    diplomas: row.diplomas ?? "",
    maxAge: String(row.maxAge ?? 45),
    deadline: ymd(row.deadline),
    examDate: ymd(row.examDate),
    applyUrl: row.applyUrl ?? "https://www.emploi-public.ma",
    sourceUrl: row.sourceUrl ?? "",
    tests: row.tests ?? "",
    documents: row.documents ?? "",
    notes: row.notes ?? "",
    specialtyIds: row.specialties?.map((s) => s.id) ?? [],
    published: row.published ?? true,
  });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));

  // Specialties of the chosen ministry (and grade, when one is chosen), plus any already linked
  const specs = useMemo(
    () => (categories.data ?? []).filter((c) => (c.ministry.id === f.ministryId && (!f.gradeId || c.grade.id === f.gradeId)) || f.specialtyIds.includes(c.id)),
    [categories.data, f.ministryId, f.gradeId, f.specialtyIds],
  );

  const save = api.concours.save.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.concours.adminList.invalidate(); onClose(); },
    onError: (e) => toast.error(e.data?.zodError ? "تحقق من الحقول: العنوان، المعرّف (حروف لاتينية صغيرة وأرقام و-)، الوزارة، والروابط" : e.message),
  });
  const submit = () => {
    if (!f.ministryId) return toast.error("اختر الوزارة");
    save.mutate({
      id: row.id,
      ...f,
      gradeId: f.gradeId || null,
      posts: Number(f.posts) || 0,
      maxAge: Number(f.maxAge) || 0,
      deadline: f.deadline || null,
      examDate: f.examDate || null,
    });
  };

  return (
    <Modal
      open
      onClose={onClose}
      title={row.id ? "تعديل المباراة" : "مباراة جديدة"}
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={submit}>حفظ</Button></>}
    >
      <div className="grid gap-4">
        <Field label="العنوان"><Input value={f.title} onChange={(e) => set("title", e.target.value)} placeholder="مباراة توظيف تقنيين من الدرجة الثالثة" /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="المعرّف في الرابط"><Input value={f.slug} dir="ltr" onChange={(e) => set("slug", e.target.value.toLowerCase())} placeholder="finances-tech3-2027" /></Field>
          <Field label="الجهة المنظمة" hint="إن كانت غير الوزارة"><Input value={f.organizer} onChange={(e) => set("organizer", e.target.value)} /></Field>
        </div>
        <div className="grid grid-cols-[1fr_1fr_100px] gap-3">
          <Field label="الوزارة">
            <Select value={f.ministryId} onChange={(e) => set("ministryId", e.target.value)}>
              <option value="">اختر</option>
              {ministries.data?.map((m) => <option key={m.id} value={m.id}>{m.shortName || m.name}</option>)}
            </Select>
          </Field>
          <Field label="الدرجة">
            <Select value={f.gradeId} onChange={(e) => set("gradeId", e.target.value)}>
              <option value="">عدة درجات</option>
              {grades.data?.map((g) => <option key={g.id} value={g.id}>{g.shortName || g.name}</option>)}
            </Select>
          </Field>
          <Field label="المناصب"><Input type="number" dir="ltr" value={f.posts} onChange={(e) => set("posts", e.target.value)} /></Field>
        </div>
        <div className="grid grid-cols-[1fr_1fr_100px] gap-3">
          <Field label="آخر أجل للترشيح"><Input type="date" dir="ltr" value={f.deadline} onChange={(e) => set("deadline", e.target.value)} /></Field>
          <Field label="تاريخ الامتحان الكتابي"><Input type="date" dir="ltr" value={f.examDate} onChange={(e) => set("examDate", e.target.value)} /></Field>
          <Field label="السن الأقصى" hint="0 = غير محدد"><Input type="number" dir="ltr" value={f.maxAge} onChange={(e) => set("maxAge", e.target.value)} /></Field>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">مستويات الشهادة المقبولة <span className="font-normal text-muted">(لاختبار الأهلية)</span></p>
          <Chips options={LEVELS} value={f.levels} onChange={(v) => set("levels", v)} />
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">مجالات التكوين <span className="font-normal text-muted">(بدون اختيار = كل المجالات)</span></p>
          <Chips options={FIELDS} value={f.fields} onChange={(v) => set("fields", v)} />
        </div>
        <Field label="الشهادات كما في الإعلان"><Textarea rows={2} value={f.diplomas} onChange={(e) => set("diplomas", e.target.value)} /></Field>
        <div>
          <p className="mb-2 text-sm font-medium">التخصصات للتحضير</p>
          {!f.ministryId ? (
            <p className="text-sm text-muted">اختر الوزارة أولا.</p>
          ) : (
            <Chips options={specs.map((s) => ({ key: s.id, label: `${s.name} · ${s.grade.shortName}` }))} value={f.specialtyIds} onChange={(v) => set("specialtyIds", v)} />
          )}
        </div>
        <Field label="الاختبارات" hint="اختبار في كل سطر"><Textarea rows={3} value={f.tests} onChange={(e) => set("tests", e.target.value)} /></Field>
        <Field label="الوثائق المطلوبة" hint="وثيقة في كل سطر. فارغ = القائمة المعتادة"><Textarea rows={3} value={f.documents} onChange={(e) => set("documents", e.target.value)} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="رابط الترشيح"><Input dir="ltr" value={f.applyUrl} onChange={(e) => set("applyUrl", e.target.value)} /></Field>
          <Field label="رابط الإعلان الرسمي"><Input dir="ltr" value={f.sourceUrl} onChange={(e) => set("sourceUrl", e.target.value)} placeholder="https://www.emploi-public.ma/..." /></Field>
        </div>
        <Field label="ملاحظات"><Textarea rows={2} value={f.notes} onChange={(e) => set("notes", e.target.value)} /></Field>
        <Toggle checked={f.published} onChange={(v) => set("published", v)} label="منشورة" />
      </div>
    </Modal>
  );
}
