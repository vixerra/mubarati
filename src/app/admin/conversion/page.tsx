"use client";

import { AlertTriangle, Banknote, Clock, Mail, MessageCircle, Repeat, TrendingDown, UserPlus, Users, Wallet } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { Card, EmptyState, PageHeader, Skeleton } from "~/components/ui";
import { cn, fmtDateTime, fmtMAD, fmtNum } from "~/lib/utils";
import { api } from "~/trpc/react";

type Days = 7 | 30 | 90;
// No rate when the base is empty or smaller than the step (visits were not counted yet)
const pct = (a: number, b: number) => (b > 0 && a <= b ? Math.round((a / b) * 1000) / 10 : null);
const fmtPct = (v: number | null) => (v === null ? "—" : `${v.toLocaleString("fr-MA")}٪`);
const intlPhone = (p: string) => "212" + p.replace(/^0/, "");
const PAGE_NAMES: Record<string, string> = { "/": "الرئيسية", "/pricing": "الأسعار", "/ministries": "الوزارات", "/lessons": "الدروس", "/dashboard": "لوحتي", "/register": "التسجيل", "/login": "الدخول" };

function Kpi({ icon: Icon, label, value, sub, tone = "brand" }: { icon: typeof Users; label: string; value: string; sub?: string; tone?: "brand" | "ok" | "sun" }) {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2 text-sm text-muted">
        <span className={cn("grid size-8 place-items-center rounded-lg", tone === "ok" ? "bg-ok-soft text-ok" : tone === "sun" ? "bg-sun-soft text-warn" : "bg-brand-50 text-brand-600")}>
          <Icon className="size-4" />
        </span>
        {label}
      </div>
      <p className="mt-3 text-2xl font-bold tracking-tight">{value}</p>
      {sub && <p className="mt-0.5 text-sm text-muted">{sub}</p>}
    </Card>
  );
}

function Funnel({ f }: { f: { visitors: number; signups: number; active: number; paywall: number; receipts: number; paid: number } }) {
  const steps = [
    { label: "الزوار", hint: "زوار مختلفون خلال الفترة", v: f.visitors },
    { label: "المسجلون", hint: "حسابات جديدة خلال الفترة", v: f.signups },
    { label: "النشطون", hint: "أنهوا امتحانا واحدا على الأقل", v: f.active },
    { label: "فتحوا نافذة الاشتراك", hint: "ضغطوا «اشترك»", v: f.paywall },
    { label: "أرسلوا وصلا", hint: "طلب أداء واحد على الأقل", v: f.receipts },
    { label: "مشتركون", hint: "فعّلوا رمزا", v: f.paid },
  ];
  const base = Math.max(...steps.map((s) => s.v), 1);
  // Biggest relative drop between two consecutive steps (ignoring steps with no data yet)
  let worst = -1;
  let worstRate = 101;
  steps.forEach((s, i) => {
    if (i === 0) return;
    const r = pct(s.v, steps[i - 1]!.v);
    if (r !== null && r < worstRate) {
      worstRate = r;
      worst = i;
    }
  });
  return (
    <Card className="p-5">
      <h2 className="font-semibold">مسار التحويل</h2>
      <p className="mb-4 text-sm text-muted">من المسجلين فصاعدا: نتابع من سجّلوا خلال الفترة، هل وصلوا إلى كل مرحلة.</p>
      <ol className="space-y-3">
        {steps.map((s, i) => {
          const rate = i === 0 ? null : pct(s.v, steps[i - 1]!.v);
          return (
            <li key={s.label}>
              {i > 0 && (
                <p className={cn("mb-1 flex items-center gap-1 ps-1 text-xs", i === worst ? "font-semibold text-bad" : "text-muted")}>
                  {i === worst && <TrendingDown className="size-3.5" />}↓ {fmtPct(rate)} {i === worst && "· أكبر تراجع"}
                </p>
              )}
              <div className="flex items-center gap-3">
                <div className="w-36 shrink-0 sm:w-44">
                  <p className="text-sm font-medium">{s.label}</p>
                  <p className="text-xs text-muted">{s.hint}</p>
                </div>
                <div className="relative h-9 flex-1 overflow-hidden rounded-lg bg-subtle">
                  <div
                    className={cn("h-full rounded-lg", i === steps.length - 1 ? "bg-ok" : "bg-brand-600")}
                    style={{ width: `${Math.max(s.v ? 2 : 0, (s.v / base) * 100)}%`, opacity: 1 - i * 0.1 }}
                  />
                  <span className="absolute inset-y-0 start-3 flex items-center text-sm font-semibold mix-blend-luminosity">{fmtNum(s.v)}</span>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 rounded-xl bg-subtle p-3 text-sm">
        نسبة التحويل الإجمالية: <b>{fmtPct(pct(f.paid, f.signups))}</b> من المسجلين
        {f.visitors > 0 && <> · <b>{fmtPct(pct(f.paid, f.visitors))}</b> من الزوار</>}
      </p>
    </Card>
  );
}

function DailyChart({ daily }: { daily: { day: string; visitors: number; signups: number; paid: number }[] }) {
  const max = Math.max(...daily.map((d) => Math.max(d.visitors, d.signups)), 1);
  const showEvery = Math.ceil(daily.length / 8);
  return (
    <Card className="p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">يوما بيوم</h2>
        <div className="flex gap-4 text-xs text-muted">
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-brand-200" />زوار</span>
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-brand-600" />تسجيلات</span>
          <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-sun" />اشتراكات</span>
        </div>
      </div>
      <div className="flex h-40 items-end gap-[2px]" dir="ltr" role="img" aria-label="الزوار والتسجيلات والاشتراكات حسب اليوم">
        {daily.map((d) => (
          <div key={d.day} className="group relative flex h-full flex-1 flex-col justify-end" title={`${d.day} · ${d.visitors} زائر · ${d.signups} تسجيل · ${d.paid} اشتراك`}>
            {d.paid > 0 && <span className="mx-auto mb-1 size-2 rounded-full bg-sun" />}
            <div className="relative w-full rounded-t-sm bg-brand-200" style={{ height: `${(d.visitors / max) * 100}%` }}>
              <div className="absolute inset-x-0 bottom-0 rounded-t-sm bg-brand-600" style={{ height: d.visitors ? `${Math.min(100, (d.signups / Math.max(d.visitors, 1)) * 100)}%` : 0 }} />
            </div>
            {!d.visitors && d.signups > 0 && <div className="w-full rounded-t-sm bg-brand-600" style={{ height: `${(d.signups / max) * 100}%` }} />}
          </div>
        ))}
      </div>
      <div className="mt-1 flex gap-[2px] text-[10px] text-muted" dir="ltr">
        {daily.map((d, i) => (
          <span key={d.day} className="flex-1 text-center">{i % showEvery === 0 ? d.day.slice(5) : ""}</span>
        ))}
      </div>
    </Card>
  );
}

export default function ConversionPage() {
  const [days, setDays] = useState<Days>(30);
  const { data: r, isLoading } = api.admin.conversion.useQuery({ days });

  return (
    <div className="space-y-6">
      <PageHeader
        title="التحويل"
        text="من زيارة الموقع إلى الاشتراك: أين يتوقف الناس، وما الذي يبيع."
        actions={
          <div className="flex rounded-xl bg-subtle p-1" role="group" aria-label="الفترة">
            {([7, 30, 90] as Days[]).map((d) => (
              <button
                key={d}
                onClick={() => setDays(d)}
                aria-pressed={days === d}
                className={cn("rounded-lg px-3 py-1.5 text-sm font-medium", days === d ? "bg-surface shadow-sm" : "text-muted hover:text-ink")}
              >
                {d} يوما
              </button>
            ))}
          </div>
        }
      />

      {isLoading || !r ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-28" />)}</div>
      ) : (
        <>
          {r.approvedIdle > 0 && (
            <Link href="/admin/payments" className="flex items-center gap-3 rounded-2xl border border-warn/30 bg-warn-soft p-4 text-sm hover:border-warn">
              <AlertTriangle className="size-5 shrink-0 text-warn" />
              <span><b>{r.approvedIdle}</b> {r.approvedIdle === 1 ? "أداء مقبول لم يُفعَّل رمزه" : "أداءات مقبولة لم تُفعَّل رموزها"} بعد. ذكّر أصحابها عبر واتساب.</span>
            </Link>
          )}

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Kpi icon={Users} label="الزوار" value={fmtNum(r.funnel.visitors)} sub={`${fmtPct(pct(r.funnel.signups, r.funnel.visitors))} منهم سجّلوا`} />
            <Kpi icon={UserPlus} label="المسجلون الجدد" value={fmtNum(r.funnel.signups)} sub={`${fmtPct(pct(r.funnel.active, r.funnel.signups))} أنهوا امتحانا`} />
            <Kpi icon={Wallet} label="مشتركون جدد" value={fmtNum(r.funnel.paid)} sub={`${fmtPct(pct(r.funnel.paid, r.funnel.signups))} من المسجلين`} tone="ok" />
            <Kpi icon={Banknote} label="المداخيل (تحويلات)" value={fmtMAD(r.revenue)} sub={`${r.approved} أداء مقبول`} tone="ok" />
            <Kpi
              icon={Clock}
              label="من التسجيل إلى الأداء"
              value={r.medianDays === null ? "—" : `${Math.round(r.medianDays * 10) / 10} يوم`}
              sub={r.avgDays === null ? "لا مشتركين جدد بعد" : `الوسيط · المتوسط ${Math.round(r.avgDays * 10) / 10} يوم`}
              tone="sun"
            />
            <Kpi icon={Repeat} label="التجديدات" value={fmtNum(r.renewals)} sub={`مقابل ${r.firstTime} اشتراكا أول`} tone="sun" />
            <Kpi icon={MessageCircle} label="فتحوا الاشتراك ولم يرسلوا وصلا" value={fmtNum(r.followUp.length)} sub="انظر قائمة المتابعة" tone="sun" />
            <Kpi
              icon={Banknote}
              label="قيمة الزائر"
              value={r.funnel.visitors ? fmtMAD(Math.round(r.revenue / r.funnel.visitors)) : "—"}
              sub="المداخيل ÷ الزوار"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_1fr]">
            <Funnel f={r.funnel} />
            <DailyChart daily={r.daily} />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card className="p-5">
              <h2 className="font-semibold">حسب الوزارة</h2>
              <p className="mb-3 text-sm text-muted">وزارة أول امتحان أجراه كل مسجل جديد.</p>
              {r.byMinistry.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted">لا بيانات بعد.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead className="text-xs text-muted"><tr><th className="py-2 text-start font-medium">الوزارة</th><th className="font-medium">نشطون</th><th className="font-medium">مشتركون</th><th className="text-end font-medium">النسبة</th></tr></thead>
                  <tbody className="divide-y divide-line">
                    {r.byMinistry.map((m) => (
                      <tr key={m.name}>
                        <td className="py-2.5">{m.name}</td>
                        <td className="text-center">{m.users}</td>
                        <td className="text-center">{m.paid}</td>
                        <td className="text-end font-semibold">{fmtPct(pct(m.paid, m.users))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </Card>
            <Card className="p-5">
              <h2 className="font-semibold">الصفحات الأكثر زيارة</h2>
              <p className="mb-3 text-sm text-muted">عدد الزوار المختلفين لكل صفحة.</p>
              {r.pages.length === 0 ? (
                <p className="py-6 text-center text-sm text-muted">بدأ عدّ الزيارات للتو، ستظهر الأرقام مع أول الزوار.</p>
              ) : (
                <ul className="space-y-2">
                  {r.pages.map((p) => (
                    <li key={p.path} className="flex items-center gap-3 text-sm">
                      <span className="w-32 shrink-0 truncate" dir={PAGE_NAMES[p.path] ? undefined : "ltr"}>{PAGE_NAMES[p.path] ?? p.path}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-subtle"><span className="block h-full rounded-full bg-brand-500" style={{ width: `${(p.visitors / r.pages[0]!.visitors) * 100}%` }} /></span>
                      <span className="w-10 text-end font-semibold">{p.visitors}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          <Card className="p-5">
            <h2 className="font-semibold">قائمة المتابعة</h2>
            <p className="mb-3 text-sm text-muted">فتحوا نافذة الاشتراك خلال الفترة، ولم يرسلوا وصلا وليس لهم اشتراك جار. رسالة قصيرة قد تكفي.</p>
            {r.followUp.length === 0 ? (
              <EmptyState icon={<MessageCircle className="size-6" />} title="لا أحد للمتابعة حاليا" />
            ) : (
              <ul className="divide-y divide-line">
                {r.followUp.map((u) => {
                  const msg = `السلام عليكم${u.name ? ` ${u.name}` : ""}، لاحظنا أنك كنت على وشك الاشتراك في مباراتي. هل تحتاج مساعدة في الأداء؟`;
                  return (
                    <li key={u.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{u.name || u.email}</p>
                        <p className="text-xs text-muted">آخر فتح {fmtDateTime(u.opened_at)} · {u.opens} {u.opens === 1 ? "مرة" : "مرات"}</p>
                      </div>
                      <div className="flex gap-2">
                        {u.phone && (
                          <a href={`https://wa.me/${intlPhone(u.phone)}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#25D366] px-3 text-sm font-medium text-white hover:opacity-90">
                            <MessageCircle className="size-4" /> واتساب
                          </a>
                        )}
                        <a href={`mailto:${u.email}?subject=${encodeURIComponent("اشتراكك في مباراتي")}&body=${encodeURIComponent(msg)}`} className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-sm font-medium hover:bg-subtle">
                          <Mail className="size-4" /> بريد
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <p className="text-xs text-muted">
            تُحسب الزيارات بشكل مجهول (معرف عشوائي في ملف تعريف الارتباط، دون عنوان IP)، ولا تُحسب زيارات المدير. بدأ العدّ مع هذا التحديث، لذا تبقى أرقام الزوار ناقصة للفترات السابقة.
          </p>
        </>
      )}
    </div>
  );
}
