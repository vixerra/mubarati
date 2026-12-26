"use client";

import { Activity, Banknote, KeyRound, UserCheck, Users } from "lucide-react";
import Link from "next/link";

import { Badge, Card, PageHeader, Skeleton } from "~/components/ui";
import { fmtDateTime, fmtMAD, fmtNum, scoreTone } from "~/lib/utils";
import { api } from "~/trpc/react";

export default function AdminOverview() {
  const { data: s, isLoading } = api.admin.stats.useQuery();

  if (isLoading || !s) {
    return (
      <>
        <PageHeader title="نظرة عامة" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-28" />)}</div>
        <Skeleton className="mt-6 h-72" />
      </>
    );
  }

  const kpis = [
    { I: Users, l: "الطلبة المسجلون", v: fmtNum(s.users), href: "/admin/users" },
    { I: UserCheck, l: "المشتركون النشطون", v: fmtNum(s.activeSubscribers), sub: s.users ? `${Math.round((s.activeSubscribers / s.users) * 100)}% من الطلبة` : undefined, href: "/admin/users?filter=subscribed" },
    { I: Banknote, l: "المداخيل هذا الشهر", v: fmtMAD(s.revenueMonth), sub: `المجموع ${fmtMAD(s.revenue)}`, href: "/admin/codes?status=used" },
    { I: Activity, l: "محاولات آخر 7 أيام", v: fmtNum(s.attempts7), sub: `المجموع ${fmtNum(s.attempts)}`, href: "/admin/exams" },
  ];

  return (
    <>
      <PageHeader title="نظرة عامة" text="ما يحدث في المنصة الآن." />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(({ I, l, v, sub, href }) => (
          <Link key={l} href={href}>
            <Card className="h-full p-5 transition-colors hover:border-brand-500/40">
              <div className="flex items-center justify-between text-sm text-muted">{l}<I className="size-4" /></div>
              <p className="mt-3 text-2xl font-bold tracking-tight tabular-nums">{v}</p>
              {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <BarChart title="المحاولات اليومية" note="آخر 14 يوما" data={s.attemptsByDay} />
        <BarChart title="التسجيلات اليومية" note="آخر 14 يوما" data={s.signupsByDay} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card className="p-5">
          <h2 className="mb-4 font-semibold">الامتحانات الأكثر اجتيازا</h2>
          {s.topExams.length === 0 ? (
            <p className="text-sm text-muted">لا محاولات بعد.</p>
          ) : (
            <div className="space-y-3">
              {s.topExams.map((e) => (
                <Link key={e.id} href={`/admin/exams/${e.id}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-subtle">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium" dir="auto">{e.title}</p>
                    <p className="text-xs text-muted">{e.category}</p>
                  </div>
                  <span className="text-sm text-muted tabular-nums">{fmtNum(e.attempts)} محاولة</span>
                  <Badge tone={scoreTone(e.avg)} className="tabular-nums">معدل {e.avg}</Badge>
                </Link>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">آخر التفعيلات</h2>
            <Badge tone="warn"><KeyRound className="size-3" />{fmtNum(s.unusedCodes)} رمزا غير مستعمل</Badge>
          </div>
          {s.recentRedeems.length === 0 ? (
            <p className="text-sm text-muted">لم يُفعَّل أي رمز بعد.</p>
          ) : (
            <ul className="space-y-3">
              {s.recentRedeems.map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{r.user}</p>
                    <p className="text-xs text-muted">{r.plan} · {fmtDateTime(r.at)}</p>
                  </div>
                  <span className="font-semibold text-ok tabular-nums">+{fmtMAD(r.price)}</span>
                </li>
              ))}
            </ul>
          )}
          <h2 className="mt-6 mb-3 font-semibold">آخر المسجلين</h2>
          <ul className="space-y-2.5">
            {s.recentUsers.map((u) => (
              <li key={u.id} className="flex items-center justify-between gap-3 text-sm">
                <Link href={`/admin/users?open=${u.id}`} className="truncate font-medium hover:text-brand-600">{u.name ?? u.email}</Link>
                <span className="shrink-0 text-xs text-muted">{fmtDateTime(u.createdAt)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}

function BarChart({ title, note, data }: { title: string; note: string; data: { day: string; n: number }[] }) {
  const max = Math.max(1, ...data.map((d) => d.n));
  const total = data.reduce((s, d) => s + d.n, 0);
  return (
    <Card className="p-5">
      <div className="flex items-baseline justify-between">
        <h2 className="font-semibold">{title}</h2>
        <p className="text-sm text-muted">{note} · <b className="text-ink tabular-nums">{fmtNum(total)}</b></p>
      </div>
      <div className="mt-5 flex h-40 items-end gap-1.5" dir="ltr">
        {data.map((d) => (
          <div key={d.day} className="group relative flex h-full flex-1 flex-col justify-end">
            <div className="rounded-t-md bg-brand-600/85 transition-colors group-hover:bg-brand-600" style={{ height: `${Math.max(d.n ? 4 : 1, (d.n / max) * 100)}%`, opacity: d.n ? 1 : 0.2 }} />
            <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 rounded-md bg-ink px-1.5 py-0.5 text-xs whitespace-nowrap text-bg group-hover:block">{d.n}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted" dir="ltr">
        <span>{data[0]?.day.slice(5)}</span>
        <span>{data.at(-1)?.day.slice(5)}</span>
      </div>
    </Card>
  );
}
