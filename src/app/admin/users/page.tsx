"use client";

import { Ban, ChevronLeft, ChevronRight, Search, ShieldCheck, Users } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";

import { Modal } from "~/components/modal";
import { Badge, Button, Card, EmptyState, Field, Input, PageHeader, Select, Skeleton } from "~/components/ui";
import { cn, fmtDate, fmtDateTime, scoreTone } from "~/lib/utils";
import { api } from "~/trpc/react";

type Filter = "all" | "subscribed" | "free" | "admins" | "banned";
const FILTERS: [Filter, string][] = [["all", "الكل"], ["subscribed", "مشتركون"], ["free", "مجانيون"], ["admins", "مدراء"], ["banned", "محظورون"]];

function UsersPage() {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [debounced, setDebounced] = useState("");
  const [filter, setFilter] = useState<Filter>((params.get("filter") as Filter) ?? "all");
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState<string | null>(params.get("open"));

  useEffect(() => {
    const t = setTimeout(() => { setDebounced(q.trim()); setPage(1); }, 250);
    return () => clearTimeout(t);
  }, [q]);

  const { data, isLoading } = api.admin.users.useQuery({ q: debounced || undefined, filter, page }, { placeholderData: (p) => p });

  return (
    <>
      <PageHeader title="المستخدمون" text={data ? `${data.total} مستخدما` : " "} />

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-60 flex-1">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <Input id="user-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث بالاسم أو البريد أو الهاتف" className="ps-10" />
        </div>
        <div className="flex gap-1 overflow-x-auto rounded-xl bg-subtle p-1">
          {FILTERS.map(([k, l]) => (
            <button key={k} onClick={() => { setFilter(k); setPage(1); }} className={cn("h-9 rounded-lg px-3 text-sm whitespace-nowrap", filter === k ? "bg-surface font-semibold shadow-sm" : "text-muted hover:text-ink")}>{l}</button>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden">
        {isLoading ? (
          <div className="space-y-2 p-4">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : !data?.rows.length ? (
          <div className="p-6"><EmptyState icon={<Users className="size-6" />} title="لا يوجد مستخدمون" text="غيّر البحث أو المرشح." /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-line bg-subtle/50 text-start text-xs text-muted">
                <tr>
                  <th className="px-4 py-3 text-start font-medium">المستخدم</th>
                  <th className="px-4 py-3 text-start font-medium">الاشتراك</th>
                  <th className="hidden px-4 py-3 text-start font-medium md:table-cell">المحاولات</th>
                  <th className="hidden px-4 py-3 text-start font-medium md:table-cell">التسجيل</th>
                  <th className="w-8" />
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.rows.map((u) => {
                  const sub = u.subscriptions[0];
                  return (
                    <tr key={u.id} onClick={() => setOpenId(u.id)} className="cursor-pointer hover:bg-subtle/60">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-subtle font-semibold">{(u.name ?? u.email).charAt(0).toUpperCase()}</span>
                          <div className="min-w-0">
                            <p className="flex items-center gap-1.5 truncate font-medium">
                              {u.name ?? "—"}
                              {u.role === "ADMIN" && <ShieldCheck className="size-4 text-brand-600" aria-label="مدير" />}
                              {u.banned && <Ban className="size-4 text-bad" aria-label="محظور" />}
                            </p>
                            <p className="truncate text-xs text-muted" dir="ltr">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">{sub ? <Badge tone="ok">حتى {fmtDate(sub.endsAt)}</Badge> : <Badge>مجاني</Badge>}</td>
                      <td className="hidden px-4 py-3 tabular-nums md:table-cell">{u._count.attempts}</td>
                      <td className="hidden px-4 py-3 text-muted md:table-cell">{fmtDate(u.createdAt)}</td>
                      <td className="px-2"><ChevronLeft className="size-4 text-muted" /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {data && data.pages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="السابق"><ChevronRight className="size-4" /></Button>
          <span className="text-sm text-muted tabular-nums">{page} / {data.pages}</span>
          <Button variant="outline" size="sm" disabled={page >= data.pages} onClick={() => setPage(page + 1)} aria-label="التالي"><ChevronLeft className="size-4" /></Button>
        </div>
      )}

      {openId && <UserModal id={openId} onClose={() => { setOpenId(null); router.replace("/admin/users"); }} />}
    </>
  );
}

function UserModal({ id, onClose }: { id: string; onClose: () => void }) {
  const utils = api.useUtils();
  const { data: u } = api.admin.user.useQuery(id);
  const { data: plans } = api.admin.plans.useQuery();
  const [days, setDays] = useState("30");
  const refresh = () => Promise.all([utils.admin.user.invalidate(id), utils.admin.users.invalidate(), utils.admin.stats.invalidate()]);
  const onError = (e: { message: string }) => toast.error(e.message);
  const setRole = api.admin.setRole.useMutation({ onSuccess: () => { toast.success("تم تحديث الدور"); void refresh(); }, onError });
  const setBanned = api.admin.setBanned.useMutation({ onSuccess: () => { toast.success("تم التحديث"); void refresh(); }, onError });
  const grant = api.admin.grant.useMutation({ onSuccess: () => { toast.success("تم منح الاشتراك"); void refresh(); }, onError });
  const revoke = api.admin.revoke.useMutation({ onSuccess: () => { toast.success("تم إلغاء الاشتراك"); void refresh(); }, onError });

  const now = Date.now();
  return (
    <Modal open onClose={onClose} title={u?.name ?? u?.email ?? "المستخدم"} wide>
      {!u ? (
        <div className="space-y-3"><Skeleton className="h-16" /><Skeleton className="h-40" /></div>
      ) : (
        <div className="space-y-6">
          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <Info l="البريد" v={<span dir="ltr">{u.email}</span>} />
            <Info l="الهاتف" v={<span dir="ltr">{u.phone ?? "—"}</span>} />
            <Info l="تاريخ التسجيل" v={fmtDate(u.createdAt)} />
            <Info l="آخر دخول" v={fmtDateTime(u.lastSeenAt)} />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => setRole.mutate({ id: u.id, role: u.role === "ADMIN" ? "STUDENT" : "ADMIN" })} disabled={setRole.isPending}>
              <ShieldCheck className="size-4" />{u.role === "ADMIN" ? "سحب صلاحية المدير" : "جعله مديرا"}
            </Button>
            <Button variant={u.banned ? "outline" : "danger"} size="sm" onClick={() => setBanned.mutate({ id: u.id, banned: !u.banned })} disabled={setBanned.isPending}>
              <Ban className="size-4" />{u.banned ? "رفع الحظر" : "حظر الحساب"}
            </Button>
          </div>

          <section>
            <h3 className="mb-3 font-semibold">الاشتراكات</h3>
            <div className="mb-3 flex flex-wrap items-end gap-2 rounded-xl bg-subtle p-3">
              <Field label="منح اشتراك يدوي" className="min-w-40 flex-1">
                <Select id="grant-days" value={days} onChange={(e) => setDays(e.target.value)}>
                  <option value="7">7 أيام</option>
                  <option value="30">30 يوما</option>
                  <option value="90">3 أشهر</option>
                  <option value="365">سنة</option>
                </Select>
              </Field>
              <Button onClick={() => grant.mutate({ userId: u.id, days: Number(days), planId: plans?.find((p) => p.durationDays === Number(days))?.id })} disabled={grant.isPending}>منح</Button>
            </div>
            {u.subscriptions.length === 0 ? (
              <p className="text-sm text-muted">لا اشتراكات.</p>
            ) : (
              <ul className="divide-y divide-line rounded-xl border border-line">
                {u.subscriptions.map((s) => {
                  const active = !s.revoked && new Date(s.endsAt).getTime() > now;
                  return (
                    <li key={s.id} className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
                      <div className="flex-1">
                        <p className="font-medium">{s.plan?.name ?? "اشتراك يدوي"} <span className="text-muted">· {s.source === "CODE" ? "برمز" : "من الإدارة"}</span></p>
                        <p className="text-xs text-muted">{fmtDate(s.startsAt)} ← {fmtDate(s.endsAt)}</p>
                      </div>
                      {s.revoked ? <Badge tone="bad">ملغى</Badge> : active ? <Badge tone="ok">نشط</Badge> : <Badge>منته</Badge>}
                      {active && <Button size="sm" variant="ghost" className="text-bad" onClick={() => revoke.mutate(s.id)}>إلغاء</Button>}
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section>
            <h3 className="mb-3 font-semibold">آخر المحاولات</h3>
            {u.attempts.length === 0 ? (
              <p className="text-sm text-muted">لا محاولات.</p>
            ) : (
              <ul className="divide-y divide-line rounded-xl border border-line">
                {u.attempts.map((a) => (
                  <li key={a.id} className="flex items-center gap-3 px-4 py-2.5 text-sm">
                    <span className="min-w-0 flex-1 truncate" dir="auto">{a.exam.title}</span>
                    <span className="text-xs text-muted">{fmtDateTime(a.createdAt)}</span>
                    <Badge tone={scoreTone(a.score)} className="tabular-nums">{a.score}/20</Badge>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </Modal>
  );
}

const Info = ({ l, v }: { l: string; v: React.ReactNode }) => (
  <div className="rounded-xl bg-subtle px-3.5 py-2.5"><p className="text-xs text-muted">{l}</p><p className="mt-0.5 truncate font-medium">{v}</p></div>
);

export default function Page() {
  return <Suspense><UsersPage /></Suspense>;
}
