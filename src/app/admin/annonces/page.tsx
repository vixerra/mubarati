"use client";

import { CalendarPlus, ChevronLeft, ChevronRight, DownloadCloud, ExternalLink, Eye, EyeOff, Newspaper, Pencil, Search, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Select, Skeleton } from "~/components/ui";
import { fmtDate } from "~/lib/concours";
import { cn } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Data = RouterOutputs["announcements"]["list"];
type Row = Data["rows"][number];
type Filter = "all" | "open" | "visible" | "hidden" | "imported";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "الكل" },
  { id: "open", label: "مفتوحة" },
  { id: "visible", label: "معروضة" },
  { id: "hidden", label: "مخفية" },
  { id: "imported", label: "صارت صفحة مباراة" },
];

const fmtTime = (d: Date | string) =>
  new Intl.DateTimeFormat("ar-MA", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Casablanca" }).format(new Date(d));

export default function AnnoncesAdmin() {
  const utils = api.useUtils();
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>("all");
  const [qInput, setQInput] = useState("");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState("8");
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [pickFor, setPickFor] = useState<Row | null>(null);

  // Debounced search
  useEffect(() => {
    const t = setTimeout(() => { setQ(qInput.trim()); setPage(0); }, 300);
    return () => clearTimeout(t);
  }, [qInput]);

  const list = api.announcements.list.useQuery({ filter, q, page }, { placeholderData: (prev) => prev });
  const refresh = () => { setSel(new Set()); void utils.announcements.list.invalidate(); };

  const scrape = api.announcements.scrape.useMutation({
    onSuccess: (r) => {
      const parts = [`${r.created} جديدة`, `${r.updated} محدّثة`, `${r.detailed} قُرئت تفاصيلها`, `${r.published} صفحة مباراة نُشرت تلقائيا`, ...(r.linked ? [`${r.linked} رُبطت بمباراة موجودة`] : [])];
      if (r.errors.length) toast.warning(`${parts.join(" · ")}. ${r.errors.length} أخطاء: ${r.errors[0]}`);
      else toast.success(`تم الجلب من ${r.pages} صفحات: ${parts.join(" · ")}`);
      refresh();
    },
    onError: (e) => toast.error(e.message),
  });
  const setVisible = api.announcements.setVisible.useMutation({ onSuccess: (_, v) => { toast.success(v.visible ? "صارت معروضة في الموقع" : "أُخفيت من الموقع"); refresh(); }, onError: (e) => toast.error(e.message) });
  const remove = api.announcements.delete.useMutation({ onSuccess: () => { toast.success("تم الحذف"); refresh(); }, onError: (e) => toast.error(e.message) });
  const toConcours = api.announcements.toConcours.useMutation({
    onSuccess: (r) => {
      toast.success(r.created ? "أُنشئت صفحة مباراة مخفية: أكملها وانشرها" : "رُبط الإعلان بصفحة المباراة الموجودة");
      setPickFor(null);
      void utils.concours.adminList.invalidate();
      router.push(`/admin/concours?edit=${r.id}`);
    },
    onError: (e, v) => {
      if (e.message === "NO_MINISTRY") setPickFor(list.data?.rows.find((r) => r.id === v.id) ?? null);
      else toast.error(e.message);
    },
  });

  const data = list.data;
  const rows = data?.rows ?? [];
  const pageCount = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;
  const allSel = rows.length > 0 && rows.every((r) => sel.has(r.id));
  const toggle = (id: string) => setSel((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const ids = [...sel];

  return (
    <>
      <PageHeader
        title="إعلانات بوابة التشغيل العمومي"
        text={
          <>
            جلب الإعلانات من emploi-public.ma. الإعلانات المعروضة والمفتوحة تظهر في صفحة «المباريات» ضمن «كل الإعلانات المفتوحة»، وكل إعلان جديد تابع لوزارة موجودة في الموقع يتحول تلقائيا إلى صفحة مباراة منشورة (كل يوم على الساعة 8 صباحا، وعند الضغط على «جلب الإعلانات»).
            {data?.lastRun && <> آخر تحديث: {fmtTime(data.lastRun)}.</>}
          </>
        }
        actions={
          <div className="flex items-center gap-2">
            <Select value={pages} onChange={(e) => setPages(e.target.value)} aria-label="عدد الصفحات" className="h-11 w-auto">
              <option value="1">آخر 9 إعلانات</option>
              <option value="3">آخر 27 إعلانا</option>
              <option value="6">آخر 54 إعلانا</option>
              <option value="10">آخر 90 إعلانا</option>
            </Select>
            <Button disabled={scrape.isPending} onClick={() => scrape.mutate({ pages: Number(pages) })}>
              <DownloadCloud className={cn("size-4", scrape.isPending && "animate-pulse")} />
              {scrape.isPending ? "جارٍ الجلب…" : "جلب الإعلانات"}
            </Button>
          </div>
        }
      />

      {data && (
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["في القاعدة", data.stats.all],
            ["الترشيح مفتوح", data.stats.open],
            ["معروضة ومفتوحة", data.stats.shown],
            ["صارت صفحة مباراة", data.stats.imported],
          ].map(([label, n]) => (
            <Card key={label} className="p-4">
              <p className="text-2xl font-bold">{n}</p>
              <p className="text-sm text-muted">{label}</p>
            </Card>
          ))}
        </div>
      )}

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="flex gap-1 overflow-x-auto rounded-xl bg-subtle p-1">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => { setFilter(f.id); setPage(0); setSel(new Set()); }}
              className={cn("h-9 shrink-0 rounded-lg px-3 text-sm font-medium", filter === f.id ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink")}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="relative min-w-56 flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <Input value={qInput} onChange={(e) => setQInput(e.target.value)} placeholder="بحث: العنوان، الإدارة، الدرجة، التخصص، الرمز" className="ps-9" />
        </label>
      </div>

      {sel.size > 0 && (
        <div className="sticky top-2 z-10 mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-white p-2 shadow-[var(--shadow-pop)]">
          <span className="px-2 text-sm font-medium">{sel.size} محددة</span>
          <Button size="sm" variant="outline" onClick={() => setVisible.mutate({ ids, visible: true })}><Eye className="size-4" />عرض في الموقع</Button>
          <Button size="sm" variant="outline" onClick={() => setVisible.mutate({ ids, visible: false })}><EyeOff className="size-4" />إخفاء</Button>
          <Button size="sm" variant="ghost" className="text-bad" onClick={() => { if (confirm(`حذف ${sel.size} إعلانات؟ ستعود عند الجلب القادم إن كانت ما تزال على البوابة.`)) remove.mutate({ ids }); }}>
            <Trash2 className="size-4" />حذف
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setSel(new Set())}>إلغاء التحديد</Button>
        </div>
      )}

      {list.isLoading ? (
        <div className="space-y-3">{Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-20" />)}</div>
      ) : !rows.length ? (
        <EmptyState
          icon={<Newspaper className="size-6" />}
          title={data?.stats.all ? "لا توجد إعلانات هنا" : "لم تُجلب أي إعلانات بعد"}
          text={data?.stats.all ? "غيّر التصفية أو البحث." : "اضغط «جلب الإعلانات» لقراءة آخر إعلانات emploi-public.ma."}
          action={!data?.stats.all ? <Button disabled={scrape.isPending} onClick={() => scrape.mutate({ pages: Number(pages) })}><DownloadCloud className="size-4" />جلب الإعلانات</Button> : undefined}
        />
      ) : (
        <Card className="divide-y divide-line">
          <label className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted">
            <input type="checkbox" className="size-4 accent-[var(--color-brand-600)]" checked={allSel} onChange={() => setSel(allSel ? new Set() : new Set(rows.map((r) => r.id)))} />
            تحديد الصفحة · {data?.total} إعلانا
          </label>
          {rows.map((a) => {
            const open = a.deadline && new Date(a.deadline).getTime() >= Date.now();
            return (
              <div key={a.id} className={cn("flex flex-wrap items-start gap-3 p-4", !a.visible && "bg-subtle/60")}>
                <input type="checkbox" aria-label="تحديد" className="mt-1 size-4 accent-[var(--color-brand-600)]" checked={sel.has(a.id)} onChange={() => toggle(a.id)} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-2 font-semibold">
                    {a.title}
                    {open ? <Badge tone="ok">مفتوحة</Badge> : <Badge>منتهية</Badge>}
                    {!a.visible && <Badge tone="warn">مخفية</Badge>}
                    {a.concours && <Badge tone="brand">{a.concours.published ? "صفحة منشورة" : "صفحة مسودة"}</Badge>}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {a.organizer}
                    {a.code && <> · <span dir="ltr">{a.code}</span></>}
                  </p>
                  {(a.grade || a.specialty) && (
                    <p className="mt-0.5 text-sm text-muted">{[a.grade, a.specialty && `التخصص: ${a.specialty}`].filter(Boolean).join(" · ")}</p>
                  )}
                  <p className="mt-1 text-sm">
                    {a.posts > 0 && `${a.posts} ${a.posts === 1 ? "منصب" : a.posts <= 10 ? "مناصب" : "منصبا"} · `}
                    آخر أجل {a.deadline ? fmtDate(a.deadline) : "؟"}
                    {a.examDate && ` · الامتحان ${fmtDate(a.examDate)}`}
                    {!a.guess.ministry && !a.concours && <span className="text-muted"> · وزارة غير معروفة في المنصة</span>}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1 rounded-lg px-3 text-sm text-muted hover:bg-subtle">
                    المصدر <ExternalLink className="size-3.5" />
                  </a>
                  <Button variant="ghost" size="sm" onClick={() => setVisible.mutate({ ids: [a.id], visible: !a.visible })} title={a.visible ? "إخفاء من الموقع" : "عرض في الموقع"}>
                    {a.visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    {a.visible ? "إخفاء" : "عرض"}
                  </Button>
                  {a.concours ? (
                    <Button variant="outline" size="sm" onClick={() => router.push(`/admin/concours?edit=${a.concours!.id}`)}><Pencil className="size-4" />صفحة المباراة</Button>
                  ) : (
                    <Button variant="outline" size="sm" disabled={toConcours.isPending} onClick={() => toConcours.mutate({ id: a.id })}>
                      <CalendarPlus className="size-4" />إنشاء صفحة مباراة
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </Card>
      )}

      {pageCount > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}><ChevronRight className="size-4" />السابق</Button>
          <span className="text-sm text-muted">صفحة {page + 1} من {pageCount}</span>
          <Button variant="outline" size="sm" disabled={page >= pageCount - 1} onClick={() => setPage((p) => p + 1)}>التالي<ChevronLeft className="size-4" /></Button>
        </div>
      )}

      {pickFor && <MinistryPicker row={pickFor} pending={toConcours.isPending} onClose={() => setPickFor(null)} onPick={(ministryId) => toConcours.mutate({ id: pickFor.id, ministryId })} />}
    </>
  );
}

function MinistryPicker({ row, pending, onClose, onPick }: { row: Row; pending: boolean; onClose: () => void; onPick: (id: string) => void }) {
  const ministries = api.admin.ministries.useQuery();
  const [id, setId] = useState("");
  return (
    <Modal
      open
      onClose={onClose}
      title="اختر الوزارة"
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={!id || pending} onClick={() => onPick(id)}>إنشاء الصفحة</Button></>}
    >
      <p className="mb-4 text-sm text-muted">لم نتعرف تلقائيا على وزارة «{row.organizer}» بين وزارات المنصة. اختر الوزارة التي تُعرض تحتها هذه المباراة.</p>
      <Field label="الوزارة">
        <Select value={id} onChange={(e) => setId(e.target.value)}>
          <option value="">اختر</option>
          {ministries.data?.map((m) => <option key={m.id} value={m.id}>{m.shortName || m.name}</option>)}
        </Select>
      </Field>
    </Modal>
  );
}
