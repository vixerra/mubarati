"use client";

import { FileText, Medal, Mic, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Select, Skeleton, Textarea, Toggle } from "~/components/ui";
import { fmtDate } from "~/lib/concours";
import { ORAL_KINDS, WRITTEN_KINDS } from "~/lib/training";
import { cn } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Tab = "sessions" | "written" | "oral";
type SessionRow = RouterOutputs["trainingAdmin"]["sessions"][number];
type WrittenRow = RouterOutputs["trainingAdmin"]["written"][number];
type OralRow = RouterOutputs["trainingAdmin"]["oral"][number];

/** Date → "YYYY-MM-DDTHH:mm" in Morocco time (UTC+1), for <input type="datetime-local"> */
const local = (d: Date | string | null | undefined) => (d ? new Date(new Date(d).getTime() + 3_600_000).toISOString().slice(0, 16) : "");
const status = (s: { startsAt: Date; endsAt: Date }) => (Date.now() < +s.startsAt ? ["قادمة", "brand"] : Date.now() <= +s.endsAt ? ["جارية", "ok"] : ["مغلقة", "neutral"]) as [string, "brand" | "ok" | "neutral"];

export default function TrainingAdmin() {
  const [tab, setTab] = useState<Tab>("sessions");
  const tabs: [Tab, string, typeof Medal][] = [["sessions", "المباريات البيضاء", Medal], ["written", "الاختبار الكتابي", FileText], ["oral", "أسئلة الشفوي", Mic]];
  return (
    <>
      <PageHeader title="التدريب" text="محتوى المرحلة الثانية: المباريات البيضاء الوطنية، مواضيع الاختبار الكتابي وأسئلة المقابلة الشفوية." />
      <div className="mb-5 flex gap-1 overflow-x-auto rounded-xl bg-subtle p-1 text-sm">
        {tabs.map(([k, l, I]) => (
          <button key={k} type="button" onClick={() => setTab(k)} className={cn("inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 font-medium", tab === k ? "bg-white shadow-sm" : "text-muted")}>
            <I className="size-4" />{l}
          </button>
        ))}
      </div>
      {tab === "sessions" ? <Sessions /> : tab === "written" ? <Written /> : <Oral />}
    </>
  );
}

function Confirm({ open, text, onClose, onYes, pending }: { open: boolean; text: string; onClose: () => void; onYes: () => void; pending: boolean }) {
  return (
    <Modal open={open} onClose={onClose} title="حذف؟" footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button variant="danger" disabled={pending} onClick={onYes}>حذف</Button></>}>
      <p>{text}</p>
    </Modal>
  );
}

// ───────────── National mock sessions ─────────────
function Sessions() {
  const utils = api.useUtils();
  const q = api.trainingAdmin.sessions.useQuery();
  const [edit, setEdit] = useState<Partial<SessionRow> | null>(null);
  const [del, setDel] = useState<SessionRow | null>(null);
  const remove = api.trainingAdmin.deleteSession.useMutation({ onSuccess: () => { setDel(null); void utils.trainingAdmin.sessions.invalidate(); } });
  return (
    <>
      <div className="mb-3 flex justify-end"><Button onClick={() => setEdit({})}><Plus className="size-4" />مباراة بيضاء</Button></div>
      {q.isLoading ? <Skeleton className="h-40" /> : !q.data?.length ? (
        <EmptyState icon={<Medal className="size-6" />} title="لا توجد مباريات بيضاء" />
      ) : (
        <Card className="divide-y divide-line">
          {q.data.map((s) => {
            const [l, tone] = status(s);
            return (
              <div key={s.id} className="flex flex-wrap items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-semibold">{s.title} <Badge tone={tone}>{l}</Badge>{!s.published && <Badge>مخفية</Badge>}{!s.isFree && <Badge>للمشتركين</Badge>}</p>
                  <p className="mt-0.5 text-sm text-muted">{fmtDate(s.startsAt)} · {s.durationMin} د · {s.commonCount}+{s.specCount} سؤالا · {s.specialties.length} تخصصا · {s._count.registrants} مسجلا · {s._count.attempts} مشاركا</p>
                </div>
                <Link href={`/training/national/${s.slug}`} target="_blank" className="inline-flex h-9 items-center rounded-lg px-3 text-sm text-muted hover:bg-subtle">عرض</Link>
                <Button variant="outline" size="sm" onClick={() => setEdit(s)}><Pencil className="size-4" />تعديل</Button>
                <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel(s)} aria-label="حذف"><Trash2 className="size-4" /></Button>
              </div>
            );
          })}
        </Card>
      )}
      {edit && <SessionModal row={edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} onClose={() => setDel(null)} pending={remove.isPending} onYes={() => del && remove.mutate(del.id)} text={`ستحذف «${del?.title}» مع أوراق ${del?._count.attempts ?? 0} مشاركا وترتيبها.`} />
    </>
  );
}

function SessionModal({ row, onClose }: { row: Partial<SessionRow>; onClose: () => void }) {
  const utils = api.useUtils();
  const cats = api.admin.categories.useQuery();
  const ministries = api.admin.ministries.useQuery();
  const [mFilter, setMFilter] = useState("");
  const [f, setF] = useState({
    title: row.title ?? "", slug: row.slug ?? "", description: row.description ?? "",
    startsAt: local(row.startsAt), endsAt: local(row.endsAt),
    durationMin: String(row.durationMin ?? 90), commonCount: String(row.commonCount ?? 20), specCount: String(row.specCount ?? 40),
    isFree: row.isFree ?? true, published: row.published ?? true, specialtyIds: row.specialties?.map((s) => s.id) ?? [],
  });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));
  const list = useMemo(() => (cats.data ?? []).filter((c) => !mFilter || c.ministry.id === mFilter), [cats.data, mFilter]);
  const save = api.trainingAdmin.saveSession.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.trainingAdmin.sessions.invalidate(); onClose(); },
    onError: (e) => toast.error(e.data?.zodError ? "تحقق من الحقول: العنوان، المعرّف (حروف لاتينية صغيرة وأرقام و-)، التواريخ والتخصصات" : e.message),
  });
  const toggleAll = (on: boolean) => set("specialtyIds", on ? [...new Set([...f.specialtyIds, ...list.map((c) => c.id)])] : f.specialtyIds.filter((id) => !list.some((c) => c.id === id)));
  return (
    <Modal open wide onClose={onClose} title={row.id ? "تعديل المباراة البيضاء" : "مباراة بيضاء جديدة"}
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={() => save.mutate({ id: row.id, ...f, durationMin: Number(f.durationMin), commonCount: Number(f.commonCount), specCount: Number(f.specCount) })}>حفظ</Button></>}>
      <div className="grid gap-4">
        <Field label="العنوان"><Input value={f.title} onChange={(e) => set("title", e.target.value)} placeholder="المباراة البيضاء الوطنية · يناير 2027" /></Field>
        <Field label="المعرّف في الرابط"><Input dir="ltr" value={f.slug} onChange={(e) => set("slug", e.target.value.toLowerCase())} placeholder="national-2027-01" /></Field>
        <Field label="الوصف"><Textarea rows={2} value={f.description} onChange={(e) => set("description", e.target.value)} /></Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="بداية النافذة (توقيت المغرب)"><Input type="datetime-local" dir="ltr" value={f.startsAt} onChange={(e) => set("startsAt", e.target.value)} /></Field>
          <Field label="نهاية النافذة"><Input type="datetime-local" dir="ltr" value={f.endsAt} onChange={(e) => set("endsAt", e.target.value)} /></Field>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Field label="المدة (دقيقة)"><Input type="number" dir="ltr" value={f.durationMin} onChange={(e) => set("durationMin", e.target.value)} /></Field>
          <Field label="أسئلة مشتركة"><Input type="number" dir="ltr" value={f.commonCount} onChange={(e) => set("commonCount", e.target.value)} /></Field>
          <Field label="أسئلة التخصص"><Input type="number" dir="ltr" value={f.specCount} onChange={(e) => set("specCount", e.target.value)} /></Field>
        </div>
        <div>
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium">التخصصات ({f.specialtyIds.length})</p>
            <div className="flex items-center gap-2">
              <Select value={mFilter} onChange={(e) => setMFilter(e.target.value)} className="h-9 text-sm">
                <option value="">كل الوزارات</option>
                {ministries.data?.map((m) => <option key={m.id} value={m.id}>{m.shortName || m.name}</option>)}
              </Select>
              <Button size="sm" variant="ghost" onClick={() => toggleAll(true)}>الكل</Button>
              <Button size="sm" variant="ghost" onClick={() => toggleAll(false)}>لا شيء</Button>
            </div>
          </div>
          <div className="flex max-h-56 flex-wrap gap-1.5 overflow-auto rounded-xl border border-line p-2">
            {list.map((c) => {
              const on = f.specialtyIds.includes(c.id);
              return (
                <button key={c.id} type="button" aria-pressed={on} onClick={() => set("specialtyIds", on ? f.specialtyIds.filter((x) => x !== c.id) : [...f.specialtyIds, c.id])}
                  className={cn("rounded-full border px-2.5 py-1 text-xs", on ? "border-brand-600 bg-brand-50 text-brand-700" : "border-line hover:bg-subtle")}>
                  {c.ministry.shortName} · {c.name} · {c.grade.shortName}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap gap-6">
          <Toggle checked={f.isFree} onChange={(v) => set("isFree", v)} label="مجانية للجميع" />
          <Toggle checked={f.published} onChange={(v) => set("published", v)} label="منشورة" />
        </div>
      </div>
    </Modal>
  );
}

// ───────────── Written tests ─────────────
function Written() {
  const utils = api.useUtils();
  const q = api.trainingAdmin.written.useQuery();
  const [edit, setEdit] = useState<Partial<WrittenRow> | null>(null);
  const [del, setDel] = useState<WrittenRow | null>(null);
  const remove = api.trainingAdmin.deleteWritten.useMutation({ onSuccess: () => { setDel(null); void utils.trainingAdmin.written.invalidate(); } });
  return (
    <>
      <div className="mb-3 flex justify-end"><Button onClick={() => setEdit({})}><Plus className="size-4" />موضوع جديد</Button></div>
      {q.isLoading ? <Skeleton className="h-40" /> : !q.data?.length ? <EmptyState icon={<FileText className="size-6" />} title="لا توجد مواضيع" /> : (
        <Card className="divide-y divide-line">
          {q.data.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 font-semibold">{t.title} <Badge tone="brand">{WRITTEN_KINDS[t.kind]}</Badge>{t.isFree && <Badge tone="ok">مجاني</Badge>}{!t.published && <Badge>مخفي</Badge>}</p>
                <p className="mt-0.5 text-sm text-muted">{t.category?.name ?? (t.ministry ? t.ministry.shortName || t.ministry.name : "عام")} · {t.durationMin} د · {t.lang === "fr" ? "فرنسية" : "عربية"} · {t._count.attempts} محاولة</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setEdit(t)}><Pencil className="size-4" />تعديل</Button>
              <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel(t)} aria-label="حذف"><Trash2 className="size-4" /></Button>
            </div>
          ))}
        </Card>
      )}
      {edit && <WrittenModal row={edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} onClose={() => setDel(null)} pending={remove.isPending} onYes={() => del && remove.mutate(del.id)} text={`ستحذف «${del?.title}» مع ${del?._count.attempts ?? 0} محاولة.`} />
    </>
  );
}

type RubricLine = { criterion: string; points: number; hint?: string };
const DEFAULT_RUBRIC: RubricLine[] = [
  { criterion: "فهم الموضوع وتحديد الإشكالية", points: 4 },
  { criterion: "صحة المعارف ودقتها", points: 6 },
  { criterion: "التصميم وتسلسل الأفكار", points: 4 },
  { criterion: "الأمثلة والاقتراحات العملية", points: 3 },
  { criterion: "سلامة اللغة والأسلوب", points: 3 },
];

function WrittenModal({ row, onClose }: { row: Partial<WrittenRow>; onClose: () => void }) {
  const utils = api.useUtils();
  const cats = api.admin.categories.useQuery();
  const ministries = api.admin.ministries.useQuery();
  const parsed = (() => { try { return JSON.parse(row.rubric ?? "[]") as RubricLine[]; } catch { return []; } })();
  const [f, setF] = useState({
    title: row.title ?? "", kind: (row.kind ?? "essay") as "essay" | "case" | "synthesis" | "technical", prompt: row.prompt ?? "",
    durationMin: String(row.durationMin ?? 60), wordsMin: String(row.wordsMin ?? 250), modelAnswer: row.modelAnswer ?? "",
    lang: (row.lang ?? "ar") as "ar" | "fr", categoryId: row.categoryId ?? "", ministryId: row.ministryId ?? "",
    isFree: row.isFree ?? false, published: row.published ?? true, order: String(row.order ?? 0),
  });
  const [rubric, setRubric] = useState<RubricLine[]>(parsed.length ? parsed : DEFAULT_RUBRIC);
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));
  const sum = rubric.reduce((a, r) => a + (Number(r.points) || 0), 0);
  const save = api.trainingAdmin.saveWritten.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.trainingAdmin.written.invalidate(); onClose(); },
    onError: (e) => toast.error(e.data?.zodError ? "تحقق من الحقول: العنوان، نص الموضوع، عناصر الجواب ومعايير الشبكة" : e.message),
  });
  return (
    <Modal open wide onClose={onClose} title={row.id ? "تعديل الموضوع" : "موضوع جديد"}
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={() => save.mutate({ id: row.id, ...f, durationMin: Number(f.durationMin), wordsMin: Number(f.wordsMin), order: Number(f.order) || 0, categoryId: f.categoryId || null, ministryId: f.ministryId || null, rubric: rubric.map((r) => ({ ...r, points: Number(r.points), hint: r.hint || undefined })) })}>حفظ</Button></>}>
      <div className="grid gap-4">
        <Field label="العنوان"><Input value={f.title} onChange={(e) => set("title", e.target.value)} /></Field>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Field label="النوع"><Select value={f.kind} onChange={(e) => set("kind", e.target.value as typeof f.kind)}>{Object.entries(WRITTEN_KINDS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</Select></Field>
          <Field label="اللغة"><Select value={f.lang} onChange={(e) => set("lang", e.target.value as "ar" | "fr")}><option value="ar">العربية</option><option value="fr">الفرنسية</option></Select></Field>
          <Field label="المدة (د)"><Input type="number" dir="ltr" value={f.durationMin} onChange={(e) => set("durationMin", e.target.value)} /></Field>
          <Field label="أدنى عدد كلمات"><Input type="number" dir="ltr" value={f.wordsMin} onChange={(e) => set("wordsMin", e.target.value)} /></Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="الوزارة" hint="فارغ = لكل المباريات"><Select value={f.ministryId} onChange={(e) => set("ministryId", e.target.value)}><option value="">عام</option>{ministries.data?.map((m) => <option key={m.id} value={m.id}>{m.shortName || m.name}</option>)}</Select></Field>
          <Field label="التخصص" hint="اختياري"><Select value={f.categoryId} onChange={(e) => set("categoryId", e.target.value)}><option value="">—</option>{cats.data?.filter((c) => !f.ministryId || c.ministry.id === f.ministryId).map((c) => <option key={c.id} value={c.id}>{c.name} · {c.grade.shortName}</option>)}</Select></Field>
        </div>
        <Field label="نص الموضوع"><Textarea rows={5} dir={f.lang === "fr" ? "ltr" : "rtl"} value={f.prompt} onChange={(e) => set("prompt", e.target.value)} /></Field>
        <Field label="عناصر الجواب المنتظر" hint="تظهر للطالب بعد التسليم"><Textarea rows={8} dir={f.lang === "fr" ? "ltr" : "rtl"} value={f.modelAnswer} onChange={(e) => set("modelAnswer", e.target.value)} /></Field>
        <div>
          <p className="mb-2 text-sm font-medium">شبكة التصحيح <span className={cn("font-normal", Math.abs(sum - 20) < 0.01 ? "text-ok" : "text-bad")}>(المجموع {sum}/20)</span></p>
          <div className="space-y-2">
            {rubric.map((r, i) => (
              <div key={i} className="grid grid-cols-[1fr_70px_auto] gap-2">
                <Input value={r.criterion} placeholder="المعيار" onChange={(e) => setRubric(rubric.map((x, j) => (j === i ? { ...x, criterion: e.target.value } : x)))} />
                <Input type="number" dir="ltr" step={0.5} value={r.points} onChange={(e) => setRubric(rubric.map((x, j) => (j === i ? { ...x, points: Number(e.target.value) } : x)))} />
                <Button variant="ghost" size="sm" className="text-bad" onClick={() => setRubric(rubric.filter((_, j) => j !== i))} aria-label="حذف المعيار"><Trash2 className="size-4" /></Button>
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={() => setRubric([...rubric, { criterion: "", points: 1 }])}><Plus className="size-4" />معيار</Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <Toggle checked={f.isFree} onChange={(v) => set("isFree", v)} label="مجاني" />
          <Toggle checked={f.published} onChange={(v) => set("published", v)} label="منشور" />
          <label className="flex items-center gap-2 text-sm">الترتيب <Input type="number" dir="ltr" className="h-9 w-20" value={f.order} onChange={(e) => set("order", e.target.value)} /></label>
        </div>
      </div>
    </Modal>
  );
}

// ───────────── Oral questions ─────────────
function Oral() {
  const utils = api.useUtils();
  const q = api.trainingAdmin.oral.useQuery();
  const [edit, setEdit] = useState<Partial<OralRow> | null>(null);
  const [del, setDel] = useState<OralRow | null>(null);
  const [kind, setKind] = useState("");
  const remove = api.trainingAdmin.deleteOral.useMutation({ onSuccess: () => { setDel(null); void utils.trainingAdmin.oral.invalidate(); } });
  const list = (q.data ?? []).filter((x) => !kind || x.kind === kind);
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <Select value={kind} onChange={(e) => setKind(e.target.value)} className="h-10 w-auto"><option value="">كل الأنواع ({q.data?.length ?? 0})</option>{Object.entries(ORAL_KINDS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</Select>
        <Button onClick={() => setEdit({})}><Plus className="size-4" />سؤال جديد</Button>
      </div>
      {q.isLoading ? <Skeleton className="h-40" /> : !list.length ? <EmptyState icon={<Mic className="size-6" />} title="لا توجد أسئلة" /> : (
        <Card className="divide-y divide-line">
          {list.map((o) => (
            <div key={o.id} className="flex items-center gap-3 p-3">
              <div className="min-w-0 flex-1">
                <p className="font-medium">{o.question}</p>
                <p className="text-xs text-muted">{ORAL_KINDS[o.kind]} · {o.ministry ? o.ministry.shortName || o.ministry.name : "عام"}{!o.published && " · مخفي"}{!o.sample && " · بدون مثال"}</p>
              </div>
              <Button variant="outline" size="sm" onClick={() => setEdit(o)} aria-label="تعديل"><Pencil className="size-4" /></Button>
              <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel(o)} aria-label="حذف"><Trash2 className="size-4" /></Button>
            </div>
          ))}
        </Card>
      )}
      {edit && <OralModal row={edit} onClose={() => setEdit(null)} />}
      <Confirm open={!!del} onClose={() => setDel(null)} pending={remove.isPending} onYes={() => del && remove.mutate(del.id)} text={`ستحذف السؤال «${del?.question}».`} />
    </>
  );
}

function OralModal({ row, onClose }: { row: Partial<OralRow>; onClose: () => void }) {
  const utils = api.useUtils();
  const ministries = api.admin.ministries.useQuery();
  const [f, setF] = useState({
    question: row.question ?? "", kind: (row.kind ?? "motivation") as "motivation" | "ministry" | "situation" | "personality" | "technical",
    ministryId: row.ministryId ?? "", tips: row.tips ?? "", sample: row.sample ?? "", order: String(row.order ?? 0), published: row.published ?? true,
  });
  const set = <K extends keyof typeof f>(k: K, v: (typeof f)[K]) => setF((x) => ({ ...x, [k]: v }));
  const save = api.trainingAdmin.saveOral.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.trainingAdmin.oral.invalidate(); onClose(); },
    onError: (e) => toast.error(e.data?.zodError ? "تحقق من نص السؤال" : e.message),
  });
  return (
    <Modal open onClose={onClose} title={row.id ? "تعديل السؤال" : "سؤال جديد"}
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={() => save.mutate({ id: row.id, ...f, ministryId: f.ministryId || null, order: Number(f.order) || 0 })}>حفظ</Button></>}>
      <div className="grid gap-4">
        <Field label="السؤال"><Textarea rows={2} value={f.question} onChange={(e) => set("question", e.target.value)} /></Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="النوع"><Select value={f.kind} onChange={(e) => set("kind", e.target.value as typeof f.kind)}>{Object.entries(ORAL_KINDS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</Select></Field>
          <Field label="الوزارة"><Select value={f.ministryId} onChange={(e) => set("ministryId", e.target.value)}><option value="">عام</option>{ministries.data?.map((m) => <option key={m.id} value={m.id}>{m.shortName || m.name}</option>)}</Select></Field>
        </div>
        <Field label="ما تنتظره اللجنة" hint="يظهر للجميع"><Textarea rows={3} value={f.tips} onChange={(e) => set("tips", e.target.value)} /></Field>
        <Field label="مثال لجواب جيد" hint="للمشتركين فقط"><Textarea rows={4} value={f.sample} onChange={(e) => set("sample", e.target.value)} /></Field>
        <div className="flex items-center gap-6">
          <Toggle checked={f.published} onChange={(v) => set("published", v)} label="منشور" />
          <label className="flex items-center gap-2 text-sm">الترتيب <Input type="number" dir="ltr" className="h-9 w-20" value={f.order} onChange={(e) => set("order", e.target.value)} /></label>
        </div>
      </div>
    </Modal>
  );
}
