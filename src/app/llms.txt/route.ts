import { abs, FAQ, SITE_DESCRIPTION, SITE_NAME, SITE_NAME_LATIN } from "~/lib/site";
import { db } from "~/server/db";
import { getCanonicalLessons } from "~/server/seo";

export const revalidate = 3600;

/** /llms.txt: a plain-text map of the site for AI assistants (llmstxt.org convention). */
export async function GET() {
  const [ministries, plans, lessons, questions] = await Promise.all([
    db.ministry.findMany({
      where: { published: true },
      orderBy: { order: "asc" },
      select: {
        slug: true, name: true, description: true,
        filieres: {
          where: { published: true, grade: { published: true } },
          orderBy: [{ grade: { order: "asc" } }, { order: "asc" }],
          select: { slug: true, name: true, description: true, targets: true, grade: { select: { name: true } }, _count: { select: { exams: true, lessons: true } } },
        },
      },
    }),
    db.plan.findMany({ where: { active: true }, orderBy: { order: "asc" }, select: { name: true, priceMad: true, durationDays: true } }),
    getCanonicalLessons(),
    db.question.count({ where: { exam: { published: true } } }),
  ]);

  const out: string[] = [
    `# ${SITE_NAME} (${SITE_NAME_LATIN})`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `${SITE_NAME_LATIN} (${abs("/")}) is a Moroccan platform to prepare public-service recruitment exams (concours de la fonction publique, مباريات الوظيفة العمومية) and the teacher recruitment exam (مباراة التعليم, CRMEF). Content is in Arabic and French, organised by ministry → grade → specialty. It has ${questions.toLocaleString("en")} practice questions with instant correction and explanations, timed mock exams, real past papers when available, and revision lessons with diagrams.`,
    "",
    "## Key pages",
    `- [Home](${abs("/")}): what the platform offers, how to start for free`,
    `- [All ministries](${abs("/ministries")}): every ministry, grade and specialty`,
    `- [Revision lessons](${abs("/lessons")}): summaries per specialty`,
    `- [Pricing](${abs("/pricing")}): free account (one exam and one lesson per specialty), then ${plans.map((p) => `${p.name} ${p.priceMad} MAD/${p.durationDays} days`).join(", ")}`,
    "",
  ];
  for (const m of ministries) {
    out.push(`## ${m.name}`, "", `${m.description}`, `URL: ${abs(`/ministries/${m.slug}`)}`, "");
    for (const f of m.filieres) {
      out.push(`- [${f.grade.name} · ${f.name}](${abs(`/tracks/${f.slug}`)}): ${f.description} (${f._count.exams} exams, ${f._count.lessons} lessons)${f.targets ? ` — ${f.targets}` : ""}`);
    }
    out.push("");
  }
  out.push("## Revision lessons", "");
  for (const l of lessons) out.push(`- [${l.title}](${abs(`/lesson/${l.id}`)})`);
  out.push("", "## FAQ", "");
  for (const [q, a] of FAQ) out.push(`### ${q}`, a, "");

  return new Response(out.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
