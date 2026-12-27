"use client";

import { MinistryMark } from "~/components/ministry-mark";
import { Building2, Pencil, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Skeleton, Textarea, Toggle } from "~/components/ui";
import { TRACK_ICONS, TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";
import { api, type RouterOutputs } from "~/trpc/react";

type Min = RouterOutputs["admin"]["ministries"][number];

export default function MinistriesPage() {
  const utils = api.useUtils();
  const { data, isLoading } = api.admin.ministries.useQuery();
  const [edit, setEdit] = useState<Partial<Min> | null>(null);
  const [del, setDel] = useState<Min | null>(null);
  const remove = api.admin.deleteMinistry.useMutation({
    onSuccess: () => { toast.success("تم حذف الوزارة"); setDel(null); void utils.admin.ministries.invalidate(); void utils.admin.categories.invalidate(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <>
      <PageHeader title="الوزارات" text="كل وزارة تنظم مباريات وتقبل شعبا معينة. الطلبة يختارون الوزارة أولا ثم الشعبة." actions={<Button onClick={() => setEdit({})}><Plus className="size-4" />وزارة جديدة</Button>} />
      {isLoading ? (
        <div className="space-y-3">{Array.from({ length: 3 }, (_, i) => <Skeleton key={i} className="h-20" />)}</div>
      ) : !data?.length ? (
        <EmptyState icon={<Building2 className="size-6" />} title="لا توجد وزارات" action={<Button onClick={() => setEdit({})}>أضف أول وزارة</Button>} />
      ) : (
        <Card className="divide-y divide-line">
          {data.map((m) => (
            <div key={m.id} className="flex flex-wrap items-center gap-4 p-4">
              <MinistryMark logo={m.logo} icon={m.icon} name={m.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 font-semibold">{m.name} {!m.published && <Badge>مخفية</Badge>}</p>
                <p className="truncate text-sm text-muted">/ministries/{m.slug} · {m._count.filieres} شعب{m.posts ? ` · ${m.posts}` : ""}</p>
              </div>
              <div className="flex gap-1">
                <Link href={`/ministries/${m.slug}`} target="_blank" className="inline-flex h-9 items-center rounded-lg px-3 text-sm text-muted hover:bg-subtle">عرض</Link>
                <Button variant="outline" size="sm" onClick={() => setEdit(m)}><Pencil className="size-4" />تعديل</Button>
                <Button variant="ghost" size="sm" className="text-bad" onClick={() => setDel(m)} aria-label="حذف"><Trash2 className="size-4" /></Button>
              </div>
            </div>
          ))}
        </Card>
      )}

      {edit && <MinistryModal min={edit} onClose={() => setEdit(null)} />}
      <Modal
        open={!!del}
        onClose={() => setDel(null)}
        title="حذف الوزارة؟"
        footer={<><Button variant="ghost" onClick={() => setDel(null)}>إلغاء</Button><Button variant="danger" disabled={remove.isPending} onClick={() => del && remove.mutate(del.id)}>حذف نهائي</Button></>}
      >
        <p>سيتم حذف «{del?.name}» مع {del?._count.filieres} شعب وكل امتحاناتها وملخصاتها ومحاولات الطلبة. لا يمكن التراجع عن هذا. لإخفائها فقط، أوقف «منشورة» من التعديل.</p>
      </Modal>
    </>
  );
}

function MinistryModal({ min, onClose }: { min: Partial<Min>; onClose: () => void }) {
  const utils = api.useUtils();
  const [f, setF] = useState({
    name: min.name ?? "",
    shortName: min.shortName ?? "",
    slug: min.slug ?? "",
    posts: min.posts ?? "",
    benefits: min.benefits ?? "",
    description: min.description ?? "",
    icon: min.icon ?? "landmark",
    logo: min.logo ?? "",
    order: String(min.order ?? 0),
    published: min.published ?? true,
  });
  const save = api.admin.saveMinistry.useMutation({
    onSuccess: () => { toast.success("تم الحفظ"); void utils.admin.ministries.invalidate(); onClose(); },
    onError: (e) => toast.error(e.data?.zodError ? "تحقق من الحقول: الاسم والمعرّف (حروف لاتينية صغيرة وأرقام و-)" : e.message),
  });
  return (
    <Modal
      open
      onClose={onClose}
      title={min.id ? "تعديل الوزارة" : "وزارة جديدة"}
      footer={<><Button variant="ghost" onClick={onClose}>إلغاء</Button><Button disabled={save.isPending} onClick={() => save.mutate({ id: min.id, ...f, order: Number(f.order) })}>حفظ</Button></>}
    >
      <div className="grid gap-4">
        <Field label="الاسم الكامل"><Input id="min-name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="وزارة الصحة والحماية الاجتماعية" /></Field>
        <div className="grid grid-cols-[1fr_1fr_90px] gap-3">
          <Field label="اسم مختصر"><Input id="min-short" value={f.shortName} onChange={(e) => setF({ ...f, shortName: e.target.value })} placeholder="الصحة" /></Field>
          <Field label="المعرّف في الرابط"><Input id="min-slug" value={f.slug} onChange={(e) => setF({ ...f, slug: e.target.value.toLowerCase() })} dir="ltr" placeholder="sante" /></Field>
          <Field label="الترتيب"><Input id="min-order" type="number" value={f.order} onChange={(e) => setF({ ...f, order: e.target.value })} dir="ltr" /></Field>
        </div>
        <Field label="المناصب" hint="افصل بينها بفاصلة عربية «،»"><Input id="min-posts" value={f.posts} onChange={(e) => setF({ ...f, posts: e.target.value })} /></Field>
        <Field label="وصف قصير"><Textarea id="min-desc" rows={2} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
        <Field label="المنح والامتيازات الاجتماعية" hint="عنصر واحد في كل سطر؛ تظهر في صفحة الوزارة وصفحات تخصصاتها"><Textarea id="min-benefits" rows={5} value={f.benefits} onChange={(e) => setF({ ...f, benefits: e.target.value })} /></Field>
        <div>
          <p className="mb-2 text-sm font-medium">الشعار</p>
          <div className="flex items-center gap-3">
            <MinistryMark logo={f.logo} icon={f.icon} size="lg" />
            <label className="cursor-pointer rounded-xl border border-line px-3 py-2 text-sm font-medium hover:bg-subtle">
              {f.logo ? "تغيير الشعار" : "رفع شعار"}
              <input
                id="min-logo"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                className="sr-only"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (!file) return;
                  try { setF((x) => ({ ...x, logo: "" })); const logo = await toLogo(file); setF((x) => ({ ...x, logo })); }
                  catch { toast.error("تعذرت قراءة الصورة"); }
                }}
              />
            </label>
            {f.logo && <Button variant="ghost" onClick={() => setF({ ...f, logo: "" })}>حذف</Button>}
          </div>
          <p className="mt-1.5 text-xs text-muted">PNG أو JPG أو WebP أو SVG. تُصغّر الصورة تلقائيا. بدون شعار تظهر الأيقونة أسفله.</p>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">الأيقونة (عند غياب الشعار)</p>
          <div className="grid grid-cols-6 gap-2">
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

/** Shrink an uploaded logo to at most 256 px and store it as a data URL (SVG is kept as is). */
async function toLogo(file: File): Promise<string> {
  const read = (f: Blob) => new Promise<string>((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = ko; r.readAsDataURL(f); });
  if (file.type === "image/svg+xml") {
    if (file.size > 400_000) throw new Error("too big");
    return read(file);
  }
  const img = await createImageBitmap(file);
  const k = Math.min(1, 256 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * k);
  c.height = Math.round(img.height * k);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL("image/webp", 0.9);
}
