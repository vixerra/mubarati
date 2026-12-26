"use client";

import { Eye, EyeOff, ListChecks, Pencil, Plus, Search, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { ClientPager, usePaged } from "~/components/client-pager";
import { Modal } from "~/components/modal";
import { Badge, Button, ButtonLink, Card, EmptyState, Input, PageHeader, Select, Skeleton } from "~/components/ui";
import { LANG_LABEL, scoreTone } from "~/lib/utils";
import { api } from "~/trpc/react";

export default function ExamsPage() {
  const utils = api.useUtils();
  const [categoryId, setCategoryId] = useState("");
  const [q, setQ] = useState("");
  const [del, setDel] = useState<{ id: string; title: string; attempts: number } | null>(null);
  const { data: cats } = api.admin.categories.useQuery();
  const { data, isLoading } = api.admin.exams.useQuery({ categoryId: categoryId || undefined, q: q.trim() || undefined }, { placeholderData: (p) => p });
  const paged = usePaged(data, 25);
  const toggle = api.admin.togglePublishExam.useMutation({ onSuccess: () => void utils.admin.exams.invalidate(), onError: (e) => toast.error(e.message) });
  const remove = api.admin.deleteExam.useMutation({
    onSuccess: () => { toast.success("تم الحذف"); setDel(null); void utils.admin.exams.invalidate(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <>
      <PageHeader
        title="الامتحانات"
        text={data ? `${data.length} امتحانا` : " "}
        actions={<ButtonLink href={`/admin/exams/new${categoryId ? `?category=${categoryId}` : ""}`}><Plus className="size-4" />امتحان جديد</ButtonLink>}
      />
      <div className="mb-4 flex flex-wrap gap-3">
        <div className="relative min-w-52 flex-1">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <Input id="exam-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث بالعنوان" className="ps-10" />
        </div>
        <Select id="exam-cat" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className="w-auto">
          <option value="">كل التخصصات</option>
          {cats?.map((c) => <option key={c.id} value={c.id}>{c.ministry.shortName} · {c.grade.shortName} · {c.name}</option>)}
        </Select>
      </div>

      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-16" />)}</div>
      ) : !data?.length ? (
        <EmptyState icon={<ListChecks className="size-6" />} title="لا توجد امتحانات" action={<ButtonLink href="/admin/exams/new">أضف امتحانا</ButtonLink>} />
      ) : (
        <Card className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-subtle/50 text-xs text-muted">
              <tr>
                <th className="px-4 py-3 text-start font-medium">الامتحان</th>
                <th className="hidden px-4 py-3 text-start font-medium md:table-cell">الشعبة</th>
                <th className="px-4 py-3 text-start font-medium">الوصول</th>
                <th className="hidden px-4 py-3 text-start font-medium sm:table-cell">النتائج</th>
                <th className="w-32" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {paged.items.map((e) => (
                <tr key={e.id} className="hover:bg-subtle/50">
                  <td className="px-4 py-3">
                    <Link href={`/admin/exams/${e.id}`} className="font-medium hover:text-brand-600" dir="auto">{e.title}</Link>
                    <p className="text-xs text-muted">{e._count.questions} أسئلة · {e.durationMin} د · {LANG_LABEL[e.lang]}{e.isCommon && <span className="ms-2 rounded bg-brand-50 px-1.5 py-0.5 text-brand-600">مشترك</span>}</p>
                  </td>
                  <td className="hidden px-4 py-3 text-muted md:table-cell">{e.category.ministry.shortName} · {e.category.name}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {e.isFree ? <Badge tone="ok">مجاني</Badge> : <Badge>مدفوع</Badge>}
                      {!e.published && <Badge tone="warn">مسودة</Badge>}
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">
                    {e._count.attempts ? <span className="flex items-center gap-2">{e._count.attempts} محاولة <Badge tone={scoreTone(e.avg ?? 0)}>{Math.round((e.avg ?? 0) * 10) / 10}</Badge></span> : <span className="text-muted">—</span>}
                  </td>
                  <td className="px-2 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="sm" onClick={() => toggle.mutate({ id: e.id, published: !e.published })} aria-label={e.published ? "إخفاء" : "نشر"} title={e.published ? "إخفاء" : "نشر"}>
                        {e.published ? <Eye className="size-4" /> : <EyeOff className="size-4 text-muted" />}
                      </Button>
                      <ButtonLink href={`/admin/exams/${e.id}`} variant="ghost" size="sm" aria-label="تعديل"><Pencil className="size-4" /></ButtonLink>
                      <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel({ id: e.id, title: e.title, attempts: e._count.attempts })} aria-label="حذف"><Trash2 className="size-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      <ClientPager {...paged} />

      <Modal
        open={!!del}
        onClose={() => setDel(null)}
        title="حذف الامتحان؟"
        footer={<><Button variant="ghost" onClick={() => setDel(null)}>إلغاء</Button><Button variant="danger" disabled={remove.isPending} onClick={() => del && remove.mutate(del.id)}>حذف نهائي</Button></>}
      >
        <p>سيتم حذف «{del?.title}» وأسئلته و{del?.attempts ?? 0} محاولة للطلبة. لا يمكن التراجع. لإخفائه فقط استعمل زر العين.</p>
      </Modal>
    </>
  );
}
