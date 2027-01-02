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
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">مباريات التوظيف المفتوحة والقادمة في المغرب</h1>
        <p className="mt-1 mb-5 text-muted">اختر مباراة لتعرف الشروط والتواريخ، ثم حضّر لها.</p>
        <ConcoursFinder items={items} initial={initial} signedIn={!!uid} />
        {announcements.length > 0 && <AnnouncementList items={announcements} />}
        <Guide />
        <p className="mt-10 text-xs leading-relaxed text-muted">
          نلخص المعلومات من قرارات فتح المباريات المنشورة. قد تتغير التواريخ أو الشروط: ارجع دائما إلى الإعلان الرسمي على بوابة التشغيل العمومي emploi-public.ma قبل الترشيح.
        </p>
      </div>
    </>
  );
}


/** Plain explanations under the list: how competitions work, the conditions, and how to prepare. */
function Guide() {
  return (
    <div className="mt-12 space-y-8 border-t border-line pt-8 leading-8">
      <section>
        <h2 className="text-xl font-bold">كيف تجري مباراة التوظيف في الوظيفة العمومية؟</h2>
        <p className="mt-2 text-muted">
          تعلن كل وزارة أو مؤسسة عمومية عن مبارياتها بقرار لفتح المباراة، ينشر على بوابة التشغيل العمومي emploi-public.ma وعلى موقعها. يحدد القرار الدرجة والسلم، وعدد المناصب في كل تخصص، والشهادة المطلوبة، وآخر أجل لإيداع الترشيح، وتاريخ الامتحان. يتم الترشيح غالبا عبر الإنترنت، ثم تنشر لائحة المترشحين المدعوين لاجتياز الاختبار الكتابي، وهي تقوم عادة مقام الاستدعاء. بعد تصحيح الكتابي تنشر لائحة المقبولين لاجتياز الاختبار الشفوي، وقد يشترط للمرور إليه معدل أدنى يحدده القرار. وفي الأخير تعلن النتائج النهائية ولائحة الانتظار.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold">ما هي الشروط العامة للترشيح؟</h2>
        <p className="mt-2 text-muted">
          يشترط عموما أن يكون المترشح مغربي الجنسية، متمتعا بحقوقه الوطنية وذا مروءة، وأن تتوفر فيه شروط القدرة البدنية التي يتطلبها المنصب، وأن يكون سنه داخل الحدود التي يضعها قرار فتح المباراة. وترتبط الدرجة بالشهادة: دبلوم تقني متخصص أو ما يعادله لدرجة تقني من الدرجة الثالثة (السلم 9)، والإجازة لدرجة متصرف من الدرجة الثالثة (السلم 10)، والماستر لدرجة متصرف من الدرجة الثانية (السلم 11)، ودبلوم مهندس دولة لدرجة مهندس دولة (السلم 11). ويطلب القرار أحيانا تخصصا دقيقا في الشهادة، لذلك يعرض كل إعلان هنا الشهادات والتخصصات المقبولة، ويمكنك استعمال اختبار الأهلية لمعرفة المباريات التي تناسب شهادتك وسنك.
        </p>
      </section>
      <section>
        <h2 className="text-xl font-bold">كيف تحضّر لمباراة على مباراتي؟</h2>
        <p className="mt-2 text-muted">
          افتح صفحة المباراة التي تهمك، ثم اختر تخصصك لتصل إلى خطة التحضير الخاصة به. تبدأ بقراءة الدروس التي تلخص ما يطرح في المباريات السابقة، ثم تتمرن بامتحانات متعددة الاختيارات تصحح فورا مع شرح كل جواب. بعد ذلك تجتاز امتحانا أبيض كاملا بنفس مدة المباراة وعدد أسئلتها، ثم تتدرب على الاختبار الكتابي بمواضيع مصححة مع شبكة التنقيط، وتستعد للشفوي بأسئلة اللجنة الخاصة بتخصصك ووزارتك، مع محاكاة بالتوقيت. وتتحقق دائما من التواريخ والشروط في الإعلان الرسمي قبل الترشيح.
        </p>
      </section>
    </div>
  );
}
