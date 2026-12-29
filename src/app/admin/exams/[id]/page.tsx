"use client";

import { ArrowDown, ArrowRight, ArrowUp, CheckCircle2, Circle, Copy, FileUp, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Button, Card, Field, Input, Select, Skeleton, Textarea, Toggle } from "~/components/ui";
import { cn, perAttempt } from "~/lib/utils";
import { api } from "~/trpc/react";

type Q = { key: string; text: string; options: string[]; answer: number; explanation: string };
const uid = () => Math.random().toString(36).slice(2);
const blankQ = (): Q => ({ key: uid(), text: "", options: ["", "", "", ""], answer: 0, explanation: "" });

/** Bulk format: question line, then "- option" lines ("* option" marks the correct one), then optional "> explanation". Blank line between questions. */
function parseBulk(src: string): Q[] {
  return src
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      const q: Q = { key: uid(), text: "", options: [], answer: 0, explanation: "" };
      for (const l of lines) {
        if (/^[-*]\s+/.test(l)) {
          if (l.startsWith("*")) q.answer = q.options.length;
          q.options.push(l.replace(/^[-*]\s+/, ""));
        } else if (l.startsWith(">")) q.explanation = l.slice(1).trim();
        else q.text = q.text ? `${q.text} ${l}` : l;
      }
      return q;
    })
    .filter((q) => q.text && q.options.length >= 2);
}

function Editor() {
  const { id } = useParams<{ id: string }>();
  const isNew = id === "new";
  const router = useRouter();
  const params = useSearchParams();
  const utils = api.useUtils();
  const { data: cats } = api.admin.categories.useQuery();
  const { data: exam, isLoading } = api.admin.exam.useQuery(id, { enabled: !isNew });

  const [meta, setMeta] = useState({ title: "", description: "", categoryId: params.get("category") ?? "", lang: "ar" as "ar" | "fr" | "en", durationMin: "10", perAttempt: "0", isCommon: false, isFree: false, published: true, order: "0" });
  const [qs, setQs] = useState<Q[]>([blankQ()]);
  const [dirty, setDirty] = useState(false);
  const [bulk, setBulk] = useState<string | null>(null);

  useEffect(() => {
    if (exam) {
      setMeta({ title: exam.title, description: exam.description, categoryId: exam.categoryId, lang: exam.lang as "ar" | "fr" | "en", durationMin: String(exam.durationMin), perAttempt: String(exam.perAttempt), isCommon: exam.isCommon, isFree: exam.isFree, published: exam.published, order: String(exam.order) });
      setQs(exam.questions.map((q) => ({ key: q.id, text: q.text, options: q.options, answer: q.answer, explanation: q.explanation })));
    }
  }, [exam]);
  useEffect(() => {
    if (isNew && !meta.categoryId && cats?.[0]) setMeta((m) => ({ ...m, categoryId: cats[0]!.id }));
  }, [isNew, cats, meta.categoryId]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const save = api.admin.saveExam.useMutation({
    onSuccess: (e) => {
      toast.success("تم حفظ الامتحان");
      setDirty(false);
      void utils.admin.exams.invalidate();
      void utils.admin.exam.invalidate(e.id);
      if (isNew) router.replace(`/admin/exams/${e.id}`);
    },
    onError: (e) => {
      const z = e.data?.zodError;
      toast.error(z ? Object.values(z.fieldErrors).flat()[0] ?? z.formErrors[0] ?? "تحقق من الحقول" : e.message);
    },
  });

  const m = (patch: Partial<typeof meta>) => { setMeta({ ...meta, ...patch }); setDirty(true); };
  const upd = (i: number, patch: Partial<Q>) => { setQs(qs.map((q, j) => (j === i ? { ...q, ...patch } : q))); setDirty(true); };
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= qs.length) return;
    const n = [...qs];
    [n[i], n[j]] = [n[j]!, n[i]!];
    setQs(n);
    setDirty(true);
  };

  const submit = () => {
    const bad = qs.findIndex((q) => !q.text.trim() || q.options.some((o) => !o.trim()));
    if (bad >= 0) return toast.error(`السؤال ${bad + 1}: النص أو أحد الاختيارات فارغ`);
    if (!meta.title.trim()) return toast.error("أدخل عنوان الامتحان");
    save.mutate({
      id: isNew ? undefined : id,
      ...meta,
      durationMin: Number(meta.durationMin),
      perAttempt: Number(meta.perAttempt) || 0,
      order: Number(meta.order),
      // Existing questions keep their id (and so their reports, statistics and review history)
      questions: qs.map(({ key, text, options, answer, explanation }) => ({ id: key, text, options, answer, explanation })),
    });
  };

  if (!isNew && isLoading) return <div className="space-y-4"><Skeleton className="h-10 w-64" /><Skeleton className="h-48" /><Skeleton className="h-64" /></div>;
  const fr = meta.lang !== "ar";

  return (
    <div className="pb-24">
      <Link href="/admin/exams" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink"><ArrowRight className="size-4" />الامتحانات</Link>
      <h1 className="mt-2 mb-6 text-2xl font-bold">{isNew ? "امتحان جديد" : "تعديل الامتحان"}</h1>

      <Card className="grid gap-4 p-5 md:grid-cols-2">
        <Field label="العنوان" className="md:col-span-2"><Input id="ex-title" value={meta.title} onChange={(e) => m({ title: e.target.value })} dir="auto" /></Field>
        <Field label="الشعبة">
          <Select id="ex-cat" value={meta.categoryId} onChange={(e) => m({ categoryId: e.target.value })}>
            {cats?.map((c) => <option key={c.id} value={c.id}>{c.ministry.shortName} · {c.grade.shortName} · {c.name}</option>)}
          </Select>
        </Field>
        <Field label="لغة الامتحان">
          <Select id="ex-lang" value={meta.lang} onChange={(e) => m({ lang: e.target.value as "ar" | "fr" | "en" })}>
            <option value="ar">العربية</option>
            <option value="fr">الفرنسية</option>
            <option value="en">الإنجليزية</option>
          </Select>
        </Field>
        <Field label="المدة (دقائق)"><Input id="ex-dur" type="number" min={1} value={meta.durationMin} onChange={(e) => m({ durationMin: e.target.value })} dir="ltr" /></Field>
        <Field label="عدد الأسئلة في كل محاولة" hint={`0 = تلقائي (${perAttempt(qs.length, 0)} من ${qs.length}). تُسحب عشوائيا من البنك ويتغير ترتيب الأجوبة.`}><Input id="ex-per" type="number" min={0} value={meta.perAttempt} onChange={(e) => m({ perAttempt: e.target.value })} dir="ltr" /></Field>
        <Field label="الترتيب داخل الشعبة"><Input id="ex-order" type="number" value={meta.order} onChange={(e) => m({ order: e.target.value })} dir="ltr" /></Field>
        <div className="flex flex-wrap gap-6 md:col-span-2">
          <Toggle checked={meta.isFree} onChange={(v) => m({ isFree: v })} label="مجاني للجميع" />
          <Toggle checked={meta.published} onChange={(v) => m({ published: v })} label="منشور" />
          <Toggle checked={meta.isCommon} onChange={(v) => m({ isCommon: v })} label="اختبار عام مشترك (يظهر في قسم منفصل)" />
        </div>
      </Card>

      <div className="mt-8 mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">الأسئلة <span className="text-muted">({qs.length})</span></h2>
        <Button variant="outline" size="sm" onClick={() => setBulk("")}><FileUp className="size-4" />استيراد نصي</Button>
      </div>

      <div className="space-y-4">
        {qs.map((q, i) => (
          <Card key={q.key} className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-lg bg-subtle text-sm font-semibold">{i + 1}</span>
              <div className="ms-auto flex gap-0.5">
                <Button variant="ghost" size="sm" onClick={() => move(i, -1)} disabled={i === 0} aria-label="أعلى"><ArrowUp className="size-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => move(i, 1)} disabled={i === qs.length - 1} aria-label="أسفل"><ArrowDown className="size-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => { const n = [...qs]; n.splice(i + 1, 0, { ...q, key: uid(), options: [...q.options] }); setQs(n); setDirty(true); }} aria-label="نسخ"><Copy className="size-4" /></Button>
                <Button variant="ghost" size="sm" className="text-bad" onClick={() => { setQs(qs.filter((_, j) => j !== i)); setDirty(true); }} disabled={qs.length === 1} aria-label="حذف"><Trash2 className="size-4" /></Button>
              </div>
            </div>
            <div dir={fr ? "ltr" : "rtl"} className="grid gap-3">
              <Textarea id={`q-${q.key}-text`} rows={2} value={q.text} onChange={(e) => upd(i, { text: e.target.value })} placeholder={fr ? "Énoncé de la question" : "نص السؤال"} />
              {q.options.map((o, k) => (
                <div key={k} className="flex items-center gap-2">
                  <button type="button" onClick={() => upd(i, { answer: k })} className={cn("grid size-11 shrink-0 place-items-center rounded-xl", q.answer === k ? "bg-ok-soft text-ok" : "text-muted hover:bg-subtle")} aria-label="الإجابة الصحيحة" title="الإجابة الصحيحة">
                    {q.answer === k ? <CheckCircle2 className="size-5" /> : <Circle className="size-5" />}
                  </button>
                  <Input id={`q-${q.key}-o${k}`} value={o} onChange={(e) => upd(i, { options: q.options.map((x, j) => (j === k ? e.target.value : x)) })} placeholder={`${fr ? "Choix" : "اختيار"} ${k + 1}`} className={cn(q.answer === k && "border-ok")} />
                  <Button variant="ghost" size="sm" disabled={q.options.length <= 2} aria-label="حذف الاختيار"
                    onClick={() => upd(i, { options: q.options.filter((_, j) => j !== k), answer: q.answer === k ? 0 : q.answer > k ? q.answer - 1 : q.answer })}>
                    <X className="size-4" />
                  </Button>
                </div>
              ))}
              {q.options.length < 6 && (
                <button type="button" onClick={() => upd(i, { options: [...q.options, ""] })} className="justify-self-start text-sm font-medium text-brand-600">+ {fr ? "Ajouter un choix" : "أضف اختيارا"}</button>
              )}
              <Textarea id={`q-${q.key}-ex`} rows={2} value={q.explanation} onChange={(e) => upd(i, { explanation: e.target.value })} placeholder={fr ? "Correction / explication" : "التصحيح والشرح"} className="bg-subtle" />
            </div>
          </Card>
        ))}
      </div>
      <Button variant="outline" className="mt-4 w-full border-dashed" onClick={() => { setQs([...qs, blankQ()]); setDirty(true); }}><Plus className="size-4" />أضف سؤالا</Button>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 backdrop-blur-xl lg:start-[260px]">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-8">
          <p className="flex-1 text-sm text-muted">{dirty ? "تغييرات غير محفوظة" : "كل التغييرات محفوظة"}</p>
          <Button onClick={submit} disabled={save.isPending}>{save.isPending ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}حفظ</Button>
        </div>
      </div>

      <Modal
        open={bulk !== null}
        onClose={() => setBulk(null)}
        title="استيراد أسئلة من نص"
        wide
        footer={<><Button variant="ghost" onClick={() => setBulk(null)}>إلغاء</Button><Button onClick={() => {
          const parsed = parseBulk(bulk ?? "");
          if (!parsed.length) return toast.error("لم يتم التعرف على أي سؤال");
          setQs([...qs.filter((q) => q.text.trim()), ...parsed]);
          setDirty(true);
          setBulk(null);
          toast.success(`تمت إضافة ${parsed.length} أسئلة`);
        }}>إضافة الأسئلة ({parseBulk(bulk ?? "").length})</Button></>}
      >
        <p className="mb-3 text-sm text-muted">سطر للسؤال، ثم الاختيارات تبدأ بـ «-»، والاختيار الصحيح يبدأ بـ «*»، والشرح يبدأ بـ «&gt;». سطر فارغ بين الأسئلة.</p>
        <Textarea id="bulk" rows={12} value={bulk ?? ""} onChange={(e) => setBulk(e.target.value)} dir="auto" className="font-mono text-sm"
          placeholder={"كم عدد جهات المملكة؟\n- 16\n* 12\n- 10\n> انتقل التقطيع من 16 إلى 12 جهة سنة 2015."} />
      </Modal>
    </div>
  );
}

export default function Page() {
  return <Suspense><Editor /></Suspense>;
}
