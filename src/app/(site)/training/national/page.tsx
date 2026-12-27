import { ArrowLeft, Medal, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { Badge, EmptyState } from "~/components/ui";
import { fmtDate } from "~/lib/concours";
import { abs, SITE_URL } from "~/lib/site";
import { db } from "~/server/db";
import { sessionStatus } from "~/server/mock";

export const metadata: Metadata = {
  title: "المباراة البيضاء الوطنية: نفس الامتحان لكل المترشحين وترتيب وطني",
  description: "شارك مجانا في المباراة البيضاء الوطنية لمباريات الوظيفة العمومية: امتحان مشترك وتخصص في موعد محدد، بنفس الأسئلة لكل مترشحي التخصص، ثم ترتيب وطني وتصحيح مفصل.",
  alternates: { canonical: "/training/national" },
};

const fmtTime = (d: Date) => new Intl.DateTimeFormat("ar-MA", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" }).format(d);

export default async function NationalList() {
  const sessions = await db.mockSession.findMany({
    where: { published: true },
    orderBy: { startsAt: "desc" },
    take: 30,
    select: { slug: true, title: true, startsAt: true, endsAt: true, durationMin: true, isFree: true, _count: { select: { registrants: true, specialties: true, attempts: true } } },
  });
  const ordered = [...sessions].sort((a, b) => {
    const o = { live: 0, upcoming: 1, closed: 2 } as const;
    const sa = sessionStatus(a), sb = sessionStatus(b);
    return o[sa] - o[sb] || (sa === "closed" ? +b.startsAt - +a.startsAt : +a.startsAt - +b.startsAt);
  });

  return (
    <>
      <JsonLd data={breadcrumb([["مباراتي", SITE_URL], ["التدريب", abs("/training")], ["المباراة البيضاء الوطنية", abs("/training/national")]])} />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">المباراة البيضاء الوطنية</h1>
          <p className="mt-3 max-w-2xl text-muted">
            في موعد محدد، يجتاز كل مترشحي التخصص نفس الامتحان (بترتيب مختلف للأسئلة)، في نفس المدة. عند الإغلاق: النقطة، التصحيح المفصل، وترتيبك الوطني بين المترشحين.
          </p>
        </div>
      </section>
      <div className="mx-auto max-w-4xl px-4 py-8">
        {!ordered.length ? (
          <EmptyState icon={<Medal className="size-6" />} title="لا توجد مباراة بيضاء مبرمجة حاليا" text="انضم لمجموعة واتساب ليصلك موعد المباراة القادمة." />
        ) : (
          <ul className="space-y-3">
            {ordered.map((s) => {
              const st = sessionStatus(s);
              return (
                <li key={s.slug}>
                  <Link href={`/training/national/${s.slug}`} className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white p-5 hover:shadow-[var(--shadow-pop)]">
                    <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Medal className="size-6" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2 font-bold">
                        {s.title}
                        {st === "live" ? <Badge tone="ok">جارية الآن</Badge> : st === "upcoming" ? <Badge tone="brand">قادمة</Badge> : <Badge>النتائج منشورة</Badge>}
                        {s.isFree && st !== "closed" && <Badge tone="ok">مجانية</Badge>}
                      </span>
                      <span className="mt-1 block text-sm text-muted">
                        {fmtDate(s.startsAt)} · من {fmtTime(s.startsAt)} إلى {fmtTime(s.endsAt)} · {s.durationMin} دقيقة · {s._count.specialties} تخصصا
                      </span>
                      <span className="mt-1 inline-flex items-center gap-1 text-sm text-muted"><Users className="size-3.5" />{st === "closed" ? `${s._count.attempts} مشاركا` : `${s._count.registrants} مسجلا`}</span>
                    </span>
                    <ArrowLeft className="size-5 text-muted" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </>
  );
}
