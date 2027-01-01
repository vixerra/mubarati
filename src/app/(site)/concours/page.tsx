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
      <div className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">المباريات</h1>
        <p className="mt-1 mb-5 text-muted">اختر مباراة لتعرف الشروط والتواريخ، ثم حضّر لها.</p>
        <ConcoursFinder items={items} initial={initial} signedIn={!!uid} />
        {announcements.length > 0 && <AnnouncementList items={announcements} />}
        <p className="mt-10 text-xs leading-relaxed text-muted">
          نلخص المعلومات من قرارات فتح المباريات المنشورة. قد تتغير التواريخ أو الشروط: ارجع دائما إلى الإعلان الرسمي على بوابة التشغيل العمومي emploi-public.ma قبل الترشيح.
        </p>
      </div>
    </>
  );
}

