import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { MinistryMark } from "~/components/ministry-mark";
import { getCatalog } from "~/server/catalog";

export const metadata = { title: "تحضيري: مباريات الوظيفة العمومية حسب الوزارة والدرجة", description: "كل الوزارات والدرجات والتخصصات: المالية، الداخلية، العدل، الصحة، الصناعة، الإسكان، الشؤون الخارجية، والتعليم. امتحانات QCM مصححة ودروس لكل مباراة.", alternates: { canonical: "/ministries" } };

/** Entry point of the catalogue: every ministry, then a secondary way in by grade. */
export default async function MinistriesIndex() {
  const { ministries, grades, specialties } = await getCatalog();

  return (
    <>
      <section className="border-b border-line bg-subtle">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">تحضيري</h1>
          <p className="mt-2 max-w-2xl text-muted">اختر وزارتك، ثم الدرجة والتخصص، لتجد امتحانات ودروس التحضير لمباراتك.</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((m) => {
            const sp = specialties.filter((s) => s.ministry.slug === m.slug);
            const gs = grades.filter((g) => sp.some((s) => s.grade.slug === g.slug));
            const exams = sp.reduce((a, s) => a + s.exams.length, 0);
            return (
              <Link key={m.id} href={`/ministries/${m.slug}`} className="group">
                <div className="ring-glow flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-all group-hover:-translate-y-0.5 group-hover:shadow-[var(--shadow-pop)]">
                  <div className="flex items-center gap-3">
                    <MinistryMark logo={m.logo} icon={m.icon} name={m.name} size="md" />
                    <h2 className="line-clamp-2 leading-snug font-bold">{m.name}</h2>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {gs.map((g) => <span key={g.slug} className="rounded-md bg-subtle px-2 py-0.5 text-xs text-muted">{g.shortName}</span>)}
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-5 text-sm">
                    <span className="text-muted">{sp.length} تخصصات · {exams} امتحانا</span>
                    <ArrowLeft className="size-4 text-muted transition-transform group-hover:-translate-x-1 group-hover:text-brand-600" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <section className="mt-12">
          <h2 className="font-semibold">أو ابدأ من الدرجة</h2>
          <p className="mt-1 text-sm text-muted">نفس الدرجة في كل الوزارات، مثلا كل مباريات التقنيين من الدرجة الثالثة.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {grades.filter((g) => specialties.some((s) => s.grade.slug === g.slug)).map((g) => (
              <Link key={g.slug} href={`/grades/${g.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium transition-colors hover:border-brand-500 hover:text-brand-600">
                {g.shortName} <span className="text-muted">· {specialties.filter((s) => s.grade.slug === g.slug).length}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-12 space-y-8 border-t border-line pt-8 leading-8">
        <section>
          <h2 className="text-xl font-bold">كيف تختار مسار التحضير المناسب؟</h2>
          <p className="mt-2 text-muted">ابدأ بالوزارة التي تنظم المباراة التي تهمك، ثم اختر الدرجة التي تناسب شهادتك، وأخيرا التخصص المذكور في قرار فتح المباراة. لكل تخصص صفحة تجمع كل ما تحتاجه: الدروس التي تلخص ما يطرح عادة في المباريات السابقة، وامتحانات متعددة الاختيارات تصحح فورا مع شرح كل جواب، وامتحانا أبيض بنفس مدة المباراة وعدد أسئلتها، ومواضيع للاختبار الكتابي، وأسئلة الشفوي الخاصة بالتخصص والوزارة. إذا كنت تحضر عدة مباريات من نفس الدرجة، ابدأ من صفحة الدرجة لترى كل التخصصات المتاحة في جميع الوزارات.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold">ما الفرق بين الدرجات؟</h2>
          <p className="mt-2 text-muted">ترتبط كل درجة بشهادة وسلم أجور. درجة تقني من الدرجة الثالثة (السلم 9) مفتوحة غالبا لحاملي دبلوم تقني متخصص، ودرجة متصرف من الدرجة الثالثة (السلم 10) لحاملي الإجازة، ودرجة متصرف من الدرجة الثانية (السلم 11) لحاملي الماستر، ودرجة مهندس دولة (السلم 11) لحاملي دبلوم مهندس الدولة. تختلف مواضيع الامتحان حسب الدرجة: أسئلة تطبيقية في التخصص للتقنيين، ومواضيع في القانون الإداري والمالية العامة والتدبير للمتصرفين، وأسئلة تقنية معمقة للمهندسين.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold">هل المحتوى مطابق للامتحانات الرسمية؟</h2>
          <p className="mt-2 text-muted">لا. الأسئلة والدروس يعدها أشخاص لهم تجربة في هذه المباريات، على نمط المواضيع السابقة وانطلاقا من النصوص القانونية والمراجع الرسمية، لكنها ليست نسخا من امتحانات الإدارات. الهدف أن تتعود على نوع الأسئلة والتوقيت، وأن تعرف نقاط ضعفك قبل يوم المباراة. ويبقى الإعلان الرسمي على بوابة التشغيل العمومي هو المرجع في الشروط والتواريخ.</p>
        </section>
        </div>
      </div>
    </>
  );
}
