import { CheckCircle2, Clock, ListChecks, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Card } from "~/components/ui";
import { activeSubscription, isAdmin } from "~/server/access";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { DIAGNOSTIC_FORMAT, FREE_MOCKS, MOCK_FORMAT } from "~/server/mock";
import { fmtDate } from "~/lib/concours";
import { scoreText } from "~/lib/utils";

import { StartMock } from "./start-button";

export const metadata: Metadata = { title: "امتحان أبيض كامل", robots: { index: false, follow: true } };

export default async function MockIntro({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ kind?: string }> }) {
  const { slug } = await params;
  const kind = (await searchParams).kind === "diagnostic" ? "diagnostic" : "mock";
  const cat = await db.category.findFirst({
    where: { slug, published: true },
    select: {
      id: true, name: true, slug: true,
      ministry: { select: { shortName: true, name: true } }, grade: { select: { shortName: true } },
      exams: { where: { published: true }, select: { isCommon: true, title: true, _count: { select: { questions: true } } } },
    },
  });
  if (!cat) notFound();

  const session = await auth();
  const uid = session?.user?.id;
  const [premium, used, history] = await Promise.all([
    uid ? activeSubscription(uid).then(async (s) => !!s || (await isAdmin(uid))) : false,
    uid ? db.mockAttempt.count({ where: { userId: uid, kind: "mock" } }) : 0,
    uid ? db.mockAttempt.findMany({ where: { userId: uid, categoryId: cat.id, submittedAt: { not: null } }, orderBy: { submittedAt: "desc" }, take: 5, select: { id: true, kind: true, score: true, submittedAt: true } }) : [],
  ]);

  const f = kind === "diagnostic" ? DIAGNOSTIC_FORMAT : MOCK_FORMAT;
  const commonPool = cat.exams.filter((e) => e.isCommon).reduce((a, e) => a + e._count.questions, 0);
  const specPool = cat.exams.filter((e) => !e.isCommon).reduce((a, e) => a + e._count.questions, 0);
  const nCommon = Math.min(f.common, commonPool), nSpec = Math.min(f.spec, specPool);
  const minutes = Math.max(10, Math.round((nCommon + nSpec) * f.minPerQuestion));
  const topics = cat.exams.map((e) => e.title);
  const freeLeft = Math.max(0, FREE_MOCKS - used);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href={`/tracks/${cat.slug}`} className="text-sm text-muted hover:text-ink">← {cat.name}</Link>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">{kind === "diagnostic" ? "اختبار تشخيصي" : "امتحان أبيض كامل"}</h1>
      <p className="mt-1 text-muted">{cat.ministry.shortName || cat.ministry.name} · {cat.grade.shortName} · {cat.name}</p>

      <Card className="mt-6 p-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <Fact icon={<ListChecks className="size-5" />} label="الأسئلة" value={`${nCommon + nSpec} سؤالا`} />
          <Fact icon={<Clock className="size-5" />} label="المدة" value={`${minutes} دقيقة`} />
          <Fact icon={<Target className="size-5" />} label="الأجزاء" value={`مشترك ${nCommon} · تخصص ${nSpec}`} />
        </div>
        <ul className="mt-6 space-y-2 text-sm">
          {(kind === "diagnostic"
            ? ["أسئلة من كل محاور التخصص لقياس مستواك", "النتيجة حسب كل محور تبني خطة مراجعتك", "لا يحتسب في عدد الامتحانات البيضاء المجانية"]
            : [
                "كما في المباراة: الوقت يمر حتى لو غادرت الصفحة، والتصحيح لا يظهر إلا في النهاية",
                "تنقل بحرية بين الأسئلة، وعلّم الأسئلة التي تريد الرجوع إليها",
                "إجاباتك تحفظ تلقائيا: يمكنك المتابعة بعد انقطاع الاتصال",
                "في النهاية: النقطة على 20، النتيجة في كل جزء وكل محور، والتصحيح المفصل",
              ]
          ).map((t) => (
            <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" />{t}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <StartMock categoryId={cat.id} kind={kind} label={kind === "diagnostic" ? "ابدأ الاختبار التشخيصي" : "ابدأ الامتحان الأبيض"} signedIn={!!uid} callbackUrl={`/training/mock/${cat.slug}${kind === "diagnostic" ? "?kind=diagnostic" : ""}`} />
          {kind === "mock" && uid && !premium && <span className="text-sm text-muted">{freeLeft ? "امتحانك الأبيض الأول مجاني" : "متاح للمشتركين"}</span>}
        </div>
      </Card>

      <section className="mt-8">
        <h2 className="font-bold">المحاور التي تشملها الأسئلة</h2>
        <div className="mt-3 flex flex-wrap gap-1.5">{topics.map((t) => <span key={t} className="rounded-md bg-subtle px-2 py-1 text-sm text-muted">{t}</span>)}</div>
      </section>

      {history.length > 0 && (
        <section className="mt-8">
          <h2 className="font-bold">نتائجك السابقة في هذا التخصص</h2>
          <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-white">
            {history.map((h) => (
              <li key={h.id}>
                <Link href={`/training/run/${h.id}`} className="flex items-center justify-between p-4 hover:bg-subtle">
                  <span>{h.kind === "diagnostic" ? "اختبار تشخيصي" : h.kind === "national" ? "مباراة بيضاء وطنية" : "امتحان أبيض"} · <span className="text-muted">{fmtDate(h.submittedAt!)}</span></span>
                  <span className={`font-bold ${scoreText(h.score)}`}>{h.score}/20</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-brand-50 text-brand-600">{icon}</span>
      <span><span className="block text-sm text-muted">{label}</span><span className="block font-semibold">{value}</span></span>
    </div>
  );
}
