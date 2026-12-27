"use client";

import { BookOpen, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ClientPager, usePaged } from "~/components/client-pager";
import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Select, Skeleton, Textarea, Toggle } from "~/components/ui";
import { LessonBody, lessonStats } from "~/components/lesson-body";
import { cn } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Lesson = RouterOutputs["admin"]["lessons"][number];

export default function LessonsPage() {
  const utils = api.useUtils();
  const [categoryId, setCategoryId] = useState("");
  const { data: cats } = api.admin.categories.useQuery();
  const { data, isLoading } = api.admin.lessons.useQuery({ categoryId: categoryId || undefined });
  const paged = usePaged(data, 25);
  const [edit, setEdit] = useState<Partial<Lesson> | null>(null);
  const [del, setDel] = useState<Lesson | null>(null);
  const remove = api.admin.deleteLesson.useMutation({
    onSuccess: () => { toast.success("تم الحذف"); setDel(null); void utils.admin.lessons.invalidate(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <>
      <PageHeader title="الدروس" text="دروس المراجعة لكل شعبة: ملخصات قصيرة لما يُطرح في المباراة." actions={<Button onClick={() => setEdit({ categoryId: categoryId || cats?.[0]?.id })}><Plus className="size-4" />درس جديد</Button>} />
      <Select id="les-cat" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="mb-4 w-auto">
        <option value="">كل التخصصات</option>
        {cats?.map((c) => <option key={c.id} value={c.id}>{c.ministry.shortName} · {c.grade.shortName} · {c.name}</option>)}
      </Select>
      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-16" />)}</div>
      ) : !data?.length ? (
        <EmptyState icon={<BookOpen className="size-6" />} title="لا توجد دروس" />
      ) : (
        <Card className="divide-y divide-line">
          {paged.items.map((l) => (
            <div key={l.id} className="flex flex-wrap items-center gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="font-medium" dir="auto">{l.title}</p>
                <p className="text-sm text-muted">{l.category.ministry.shortName} · {l.category.name} · {lessonStats(l.content).points} نقطة · {lessonStats(l.content).tips} للامتحان</p>
              </div>
              <div className="flex gap-1">
                {l.isFree ? <Badge tone="ok">مجاني</Badge> : <Badge>مدفوع</Badge>}
                {!l.published && <Badge tone="warn">مسودة</Badge>}
              </div>
              <Button variant="outline" size="sm" onClick={() => setEdit(l)}><Pencil className="size-4" />تعديل</Button>
              <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel(l)} aria-label="حذف"><Trash2 className="size-4" /></Button>
            </div>
          ))}
        </Card>
      )}
      <ClientPager {...paged} />

      {edit && <LessonModal lesson={edit} cats={cats ?? []} onClose={() => setEdit(null)} />}
      <Modal open={!!del} onClose={() => setDel(null)} title="حذف الدرس؟"
        footer={<><Button variant="ghost" onClick={() => setDel(null)}>إلغاء</Button><Button variant="danger" onClick={() => del && remove.mutate(del.id)}>حذف نهائي</Button></>}>
        <p>سيتم حذف «{del?.title}» نهائيا.</p>
      </Modal>
    </>
  );
}

function LessonModal({ lesson, cats, onClose }: { lesson: Partial<Lesson>; cats: { id: string; name: string; ministry: { shortName: string }; grade: { shortName: string } }[]; onClose: () => void }) {
  const utils = api.useUtils();
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const [f, setF] = useState({
    title: lesson.title ?? "",
    categoryId: lesson.categoryId ?? cats[0]?.id ?? "",
    lang: (lesson.lang ?? "ar") as "ar" | "fr" | "en",
    content: lesson.content ?? "",
    isFree: lesson.isFree ?? false,
    published: lesson.published ?? true,
    order: String(lesson.order ?? 0),
  });
  const save = api.admin.saveLesson.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.admin.lessons.invalidate(); onClose(); },
    onError: (e) => toast.error(e.data?.zodError ? "تحقق من العنوان والمحتوى" : e.message),
  });
  return (
    <Modal open onClose={onClose} title={lesson.id ? "تعديل الدرس" : "درس جديد"} wide
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={() => save.mutate({ id: lesson.id, ...f, order: Number(f.order) })}>حفظ</Button></>}>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="العنوان" className="sm:col-span-3"><Input id="les-title" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} dir="auto" /></Field>
        <Field label="الشعبة"><Select id="les-cat2" value={f.categoryId} onChange={(e) => setF({ ...f, categoryId: e.target.value })}>{cats.map((c) => <option key={c.id} value={c.id}>{c.ministry.shortName} · {c.grade.shortName} · {c.name}</option>)}</Select></Field>
        <Field label="اللغة"><Select id="les-lang" value={f.lang} onChange={(e) => setF({ ...f, lang: e.target.value as "ar" | "fr" | "en" })}><option value="ar">العربية</option><option value="fr">الفرنسية</option><option value="en">الإنجليزية</option></Select></Field>
        <Field label="الترتيب"><Input id="les-order" type="number" value={f.order} onChange={(e) => setF({ ...f, order: e.target.value })} dir="ltr" /></Field>
        <div className="sm:col-span-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="les-content" className="text-sm font-medium">المحتوى</label>
            <div className="flex gap-1 rounded-lg bg-subtle p-1 text-xs">
              {([["edit", "تحرير"], ["preview", "معاينة"]] as const).map(([k, l]) => (
                <button key={k} type="button" onClick={() => setTab(k)} className={cn("rounded-md px-3 py-1", tab === k ? "bg-white font-medium shadow-sm" : "text-muted")}>{l}</button>
              ))}
            </div>
          </div>
          {tab === "edit" ? (
            <>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {[
                  ["# ", "عنوان قسم"], ["! ", "مهم للامتحان"], ["مصطلح: ", "مصطلح: شرح"],
                  ["@org الهيكل التنظيمي\nالوزير\n~ الديوان\n~ المفتشية العامة\n- الكتابة العامة\n-- مديرية أولى\n-- مديرية ثانية\n@end\n", "مخطط تنظيمي"],
                  ["@mind محاور الدرس\nموضوع الدرس\n- المحور الأول\n-- نقطة\n-- نقطة\n- المحور الثاني\n-- نقطة\n@end\n", "خريطة المحاور"],
                  ["@flow مراحل المسطرة\n- المرحلة 1: تفصيل\n- المرحلة 2: تفصيل\n- المرحلة 3: تفصيل\n@end\n", "مراحل"],
                  ["@pyramid التراتبية\n- المستوى الأعلى: تفصيل\n- المستوى الثاني: تفصيل\n- المستوى الثالث: تفصيل\n@end\n", "هرم"],
                ].map(([pre, label]) => (
                  <button key={label} type="button" onClick={() => setF({ ...f, content: (f.content && !f.content.endsWith("\n") ? f.content + "\n" : f.content) + pre })} className="rounded-lg border border-line px-2.5 py-1 text-xs hover:bg-subtle">+ {label}</button>
                ))}
              </div>
              <Textarea id="les-content" rows={14} value={f.content} onChange={(e) => setF({ ...f, content: e.target.value })} dir={f.lang === "ar" ? "rtl" : "ltr"} className="font-mono text-sm" />
              <p className="mt-2 text-xs leading-relaxed text-muted">سطر لكل نقطة. <b>#</b> في بداية السطر = عنوان قسم، <b>!</b> = نقطة مهمة للامتحان (تظهر مميزة)، <b>مصطلح: شرح</b> = يظهر المصطلح بخط عريض. المخططات تبدأ بـ <b>@org</b> أو <b>@mind</b> أو <b>@flow</b> أو <b>@pyramid</b> وتنتهي بـ <b>@end</b>؛ عدد الشرطات <b>-</b> يحدد المستوى، و<b>~</b> لهيئة ملحقة. شاهد النتيجة في «معاينة».</p>
            </>
          ) : (
            <div className="max-h-[60vh] overflow-y-auto rounded-xl bg-subtle p-3">{f.content.trim() ? <LessonBody content={f.content} lang={f.lang} /> : <p className="p-6 text-center text-muted">لا يوجد محتوى بعد.</p>}</div>
          )}
        </div>
        <div className="flex flex-wrap gap-6 sm:col-span-3">
          <Toggle checked={f.isFree} onChange={(v) => setF({ ...f, isFree: v })} label="مجاني للجميع" />
          <Toggle checked={f.published} onChange={(v) => setF({ ...f, published: v })} label="منشور" />
        </div>
      </div>
    </Modal>
  );
}
