import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { abs, SITE_URL } from "~/lib/site";
import { getAnnouncements } from "~/server/announcements";
import { auth } from "~/server/auth";
import { getConcours } from "~/server/concours";
import { daysLeft } from "~/lib/concours";
import { db } from "~/server/db";

import { AnnouncementList } from "./announcements";
import { ConcoursFinder } from "./finder";

export const metadata: Metadata = {
  title: "مباريات التوظيف المفتوحة والقادمة في المغرب: الشروط والتواريخ",
  description: "مباريات الوظيفة العمومية المفتوحة للترشيح والقادمة: آخر أجل، تاريخ الامتحان، عدد المناصب، الشهادات والسن المطلوبة، والوثائق. اختبار أهلية مجاني وتحضير بامتحانات مصححة.",
  alternates: { canonical: "/concours" },
};

export default async function ConcoursPage() {
  const [items, session, announcements] = await Promise.all([getConcours(), auth(), getAnnouncements()]);
  const uid = session?.user?.id;
  const me = uid ? await db.user.findUnique({ where: { id: uid }, select: { eligLevel: true, eligField: true, birthYear: true } }) : null;
  const initial = me ? { level: me.eligLevel ?? "", field: me.eligField ?? "", birthYear: me.birthYear } : null;
  const open = items.filter((c) => c.status === "open").length;
  const upcoming = items.filter((c) => c.status === "upcoming").length;
  const closing = items.filter((c) => c.status === "open" && c.deadline && daysLeft(c.deadline) <= 7).length;

  const ld = [
    breadcrumb([["مباراتي", SITE_URL], ["المباريات", abs("/concours")]]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "مباريات الوظيفة العمومية المفتوحة والقادمة",
      itemListElement: items.filter((c) => c.status !== "past").map((c, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/concours/${c.slug}`), name: c.title })),
    },
  ];

  return (
    <>
      <JsonLd data={ld} />
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
          <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">المباريات</h1>
          <p className="mt-2 max-w-2xl text-muted">كل مباريات الوظيفة العمومية في مكان واحد: متى ينتهي الترشيح، متى الامتحان، ومن يمكنه الترشح.</p>
          <div className="mt-5 grid grid-cols-3 gap-2 sm:max-w-lg">
            <Stat value={open} label="مفتوحة للترشيح" tone="ok" />
            <Stat value={closing} label="تنتهي هذا الأسبوع" tone="warn" />
            <Stat value={upcoming} label="امتحانات قادمة" tone="brand" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
        <ConcoursFinder items={items} initial={initial} signedIn={!!uid} />
        {announcements.length > 0 && <AnnouncementList items={announcements} />}
        <p className="mt-10 text-xs leading-relaxed text-muted">
          نلخص المعلومات من قرارات فتح المباريات المنشورة. قد تتغير التواريخ أو الشروط: ارجع دائما إلى الإعلان الرسمي على بوابة التشغيل العمومي emploi-public.ma قبل الترشيح.
        </p>
      </div>
    </>
  );
}

function Stat({ value, label, tone }: { value: number; label: string; tone: "ok" | "warn" | "brand" }) {
  const c = { ok: "text-ok", warn: "text-warn", brand: "text-brand-600" }[tone];
  return (
    <div className="rounded-xl border border-line bg-white px-3 py-2.5">
      <p className={`text-2xl font-bold tabular-nums ${c}`}>{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
