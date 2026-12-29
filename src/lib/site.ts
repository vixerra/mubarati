/** Public identity of the site, used for SEO (metadata, sitemap, structured data, llms.txt). */
// The live site answers on www (the bare domain redirects there), so URLs given to search engines use www
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mubarati.com").replace(/\/$/, "");
export const SITE_NAME = "مباراتي";
export const SITE_NAME_LATIN = "Mubarati";
export const SITE_TITLE = "مباراتي — التحضير لمباريات الوظيفة العمومية بالمغرب";
export const SITE_DESCRIPTION =
  "منصة مغربية للتحضير لمباريات الوظيفة العمومية ومباراة التعليم: امتحانات تجريبية QCM مصححة فورا مع الشرح، ومواضيع حقيقية، وملخصات للمراجعة حسب الوزارة والدرجة والتخصص (تقنيون، متصرفون، مهندسو الدولة، أساتذة).";
export const SITE_KEYWORDS = [
  "مباريات الوظيفة العمومية",
  "مباراة التعليم",
  "مباراة التعليم 2026",
  "امتحانات سابقة مع التصحيح",
  "مباراة تقني الدرجة الثالثة",
  "مباراة متصرف الدرجة الثالثة",
  "مباراة مهندس الدولة",
  "مباريات وزارة المالية",
  "مباريات وزارة الداخلية",
  "مباريات وزارة الصحة",
  "QCM مباريات",
  "concours fonction publique Maroc",
  "préparation concours emploi public",
  "concours enseignement CRMEF",
  "concours technicien 3e grade",
  "emploi-public.ma",
];

export const abs = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Questions answered on the landing page; reused in FAQPage structured data and llms.txt. */
export const FAQ: [string, string][] = [
  ["ما هي «مباراتي»؟", "منصة مغربية للتحضير لمباريات الوظيفة العمومية: امتحانات تجريبية على نمط المباريات، تصحيح فوري مع شرح كل جواب، ودروس ملخصة، مرتبة حسب الوزارة والدرجة والتخصص."],
  ["من يعد الأسئلة؟ وهل هي مأخوذة من المباريات الرسمية؟", "يعد الأسئلة أشخاص لهم تجربة في هذه المباريات ويعرفون محاورها ونمطها، ونضيف مواضيع حقيقية حين تتوفر (مثل مباريات وزارة المالية 2026). الأسئلة ليست نسخا رسمية صادرة عن الإدارات."],
  ["ما هي المباريات المتوفرة؟", "مباريات وزارات المالية، الداخلية، العدل، الصناعة والتجارة، الإسكان، الشؤون الخارجية، الصحة، ومباراة التعليم (الابتدائي، الثانوي الإعدادي والتأهيلي)، لدرجات التقنيين والمتصرفين ومهندسي الدولة والأساتذة."],
  ["كيف أستعد لمباراة التعليم؟", "راجع علوم التربية (المعامل 8 في كل التخصصات)، والديداكتيك، ومادة تخصصك، ثم تدرب على امتحانات مؤقتة مصححة. تجد في «مباراتي» امتحانات ودروسا لكل تخصص."],
  ["ما الفرق بين الدرجات؟", "تقني الدرجة الثالثة (السلم 9) مستوى باك+2، ثم الدرجتان الثانية والأولى بمستوى أعلى، والمتصرف من الدرجة الثالثة (الإجازة)، ومهندس الدولة (السلم 11). الشروط الدقيقة يحددها إعلان كل مباراة."],
  ["هل يمكنني التجربة قبل الدفع؟", "نعم. أنشئ حسابا مجانيا وستجد امتحانا ودرسا مجانيين في كل تخصص."],
  ["كيف أدفع وأفعّل اشتراكي؟", "تحوّل المبلغ إلى حسابنا البنكي وترفع صورة الوصل في التطبيق، فنتحقق منه ونرسل إليك رمز التفعيل."],
  ["هل الاشتراك يشمل كل الدرجات؟", "نعم. اشتراك واحد يفتح كل الوزارات والدرجات والتخصصات والدروس."],
];

/** Plain-text summary of a lesson for meta descriptions (diagram and markup lines left out). */
export function lessonExcerpt(content: string, max = 155) {
  const text = content
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !/^(@|#)/.test(l) && !/^-+\s/.test(l) && !l.startsWith("~"))
    .map((l) => l.replace(/^!\s*/, ""))
    .join(" ")
    .replace(/\s+/g, " ");
  return text.length > max ? `${text.slice(0, max - 1).replace(/\s\S*$/, "")}…` : text;
}

export const clip = (s: string, max = 155) => (s.length > max ? `${s.slice(0, max - 1).replace(/\s\S*$/, "")}…` : s);

/** Public preview of a locked lesson: its first key points, diagrams left out. */
export function lessonPreview(content: string, points = 5) {
  const out: string[] = [];
  let inDiagram = false, n = 0;
  for (const raw of content.split("\n")) {
    const l = raw.trim();
    if (!l) continue;
    if (inDiagram) { if (l === "@end") inDiagram = false; continue; }
    if (/^@(org|mind|flow|pyramid)\b/.test(l)) { inDiagram = true; continue; }
    out.push(l);
    if (!l.startsWith("#") && ++n >= points) break;
  }
  // A heading whose section only held a diagram would show as an empty card: drop it
  return out.filter((l, i) => !l.startsWith("#") || (out[i + 1] !== undefined && !out[i + 1]!.startsWith("#"))).join("\n");
}
