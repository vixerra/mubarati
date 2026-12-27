import type { Metadata } from "next";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { abs, SITE_URL } from "~/lib/site";
import { getAnnouncements } from "~/server/announcements";
import { auth } from "~/server/auth";
import { getConcours } from "~/server/concours";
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
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">المباريات المفتوحة والقادمة</h1>
          <p className="mt-2 max-w-2xl text-muted">
            آخر أجل للترشيح، تاريخ الامتحان، الشروط والوثائق، ثم التحضير مباشرة بامتحانات مصححة. اعرف في ثوان المباريات التي تناسب شهادتك.
          </p>
          <div className="mt-5 flex flex-wrap gap-6 text-sm">
            <p><span className="text-2xl font-bold text-ink">{open}</span> <span className="text-muted">مفتوحة للترشيح</span></p>
            <p><span className="text-2xl font-bold text-ink">{upcoming}</span> <span className="text-muted">امتحانات قادمة</span></p>
            {announcements.length > 0 && (
              <a href="#all" className="hover:underline"><span className="text-2xl font-bold text-ink">{announcements.length}</span> <span className="text-muted">إعلانا مفتوحا على بوابة التشغيل العمومي</span></a>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <ConcoursFinder items={items} initial={initial} signedIn={!!uid} />
        {announcements.length > 0 && <AnnouncementList items={announcements} />}
        <p className="mt-10 text-xs leading-relaxed text-muted">
          نلخص المعلومات من قرارات فتح المباريات المنشورة. قد تتغير التواريخ أو الشروط: ارجع دائما إلى الإعلان الرسمي على بوابة التشغيل العمومي emploi-public.ma قبل الترشيح.
        </p>
      </div>
    </>
  );
}
