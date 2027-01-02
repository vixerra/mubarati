import type { Metadata } from "next";
import Link from "next/link";

import { breadcrumb, JsonLd } from "~/components/json-ld";
import { abs, SITE_URL } from "~/lib/site";

export const metadata: Metadata = {
  title: "من نحن: مباراتي، منصة التحضير لمباريات الوظيفة العمومية بالمغرب",
  description: "مباراتي منصة مغربية للتحضير لمباريات التوظيف في الوظيفة العمومية: امتحانات على نمط المباريات السابقة بتصحيح فوري، دروس، امتحان أبيض، كتابي وشفوي.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumb([["مباراتي", SITE_URL], ["من نحن", abs("/about")]]), { "@context": "https://schema.org", "@type": "Organization", name: "مباراتي", url: SITE_URL }]} />
      <article className="mx-auto max-w-3xl space-y-8 px-4 py-10 leading-8">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">من نحن: مباراتي، منصة التحضير لمباريات الوظيفة العمومية</h1>
        <section>
          <h2 className="text-xl font-bold">ماذا تقدم المنصة؟</h2>
          <p className="mt-2 text-muted">
            مباراتي منصة مغربية تساعد المترشحين على التحضير لمباريات التوظيف في الوزارات والمؤسسات العمومية. نجمع في مكان واحد المباريات المفتوحة والقادمة مع شروطها وتواريخها، ولكل تخصص خطة تحضير: دروس تلخص ما يطرح عادة، وامتحانات متعددة الاختيارات تصحح فورا مع شرح كل جواب، وامتحان أبيض بنفس مدة المباراة، ومواضيع للاختبار الكتابي مع شبكة التنقيط، وأسئلة الشفوي الخاصة بكل تخصص ووزارة.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold">من أين يأتي المحتوى؟</h2>
          <p className="mt-2 text-muted">
            يعد الأسئلة والدروس أشخاص لهم تجربة في هذه المباريات، على نمط المواضيع السابقة وانطلاقا من النصوص القانونية والمراجع الرسمية. ليست نسخا رسمية من امتحانات الإدارات، ولا تربطنا أي علاقة بالجهات المنظمة للمباريات. نلخص معلومات المباريات من قرارات فتحها المنشورة على بوابة التشغيل العمومي emploi-public.ma، وننصح دائما بالرجوع إلى الإعلان الرسمي قبل الترشيح.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold">كيف نصحح الأخطاء؟</h2>
          <p className="mt-2 text-muted">
            تحت كل سؤال زر للتبليغ عن خطأ، ونراجع كل تبليغ ونصحح السؤال أو الشرح عند الحاجة. ونحين الدروس والأسئلة كلما تغير نص قانوني أو نظام مباراة. لأي ملاحظة أخرى يمكنك <Link href="/contact" className="font-medium text-brand-600 hover:underline">التواصل معنا</Link>.
          </p>
        </section>
      </article>
    </>
  );
}
