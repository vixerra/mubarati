/**
 * Concours finder: diploma levels, fields of study, status by date and eligibility.
 * Shared by the server pages, the eligibility test (client) and the admin editor.
 */

export const LEVELS = [
  { key: "qualif", label: "دبلوم التأهيل المهني" },
  { key: "tech", label: "دبلوم التقني أو الباكالوريا" },
  { key: "bac2", label: "تقني متخصص، DUT، BTS، DEUG (باك+2)" },
  { key: "licence", label: "الإجازة أو الإجازة المهنية (باك+3)" },
  { key: "master", label: "الماستر أو ما يعادله (باك+5)" },
  { key: "ing", label: "دبلوم مهندس دولة" },
  { key: "doctorat", label: "الدكتوراه" },
] as const;

export const FIELDS = [
  { key: "info", label: "المعلوميات والبرمجة" },
  { key: "reseaux", label: "الشبكات والاتصالات" },
  { key: "gestion", label: "التدبير والمحاسبة والمالية" },
  { key: "eco", label: "الاقتصاد والإحصاء" },
  { key: "droit", label: "القانون والشريعة" },
  { key: "gc", label: "الهندسة المدنية والبناء والطبوغرافيا" },
  { key: "indus", label: "الصناعة والميكانيك والكهرباء" },
  { key: "sante", label: "الصحة والهندسة الطبية" },
  { key: "commerce", label: "التجارة والتسويق" },
  { key: "secretariat", label: "السكرتارية والإدارة" },
  { key: "lettres", label: "اللغات والآداب والعلوم الإنسانية" },
  { key: "sciences", label: "الرياضيات والعلوم" },
  { key: "agro", label: "الفلاحة والبيئة" },
] as const;

export type LevelKey = (typeof LEVELS)[number]["key"];
export type FieldKey = (typeof FIELDS)[number]["key"];

export const levelLabel = (k: string) => LEVELS.find((l) => l.key === k)?.label ?? k;
export const fieldLabel = (k: string) => FIELDS.find((f) => f.key === k)?.label ?? k;
export const splitKeys = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
export const lines = (s: string) => s.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);

const DAY = 86_400_000;
/** End of a calendar day in Morocco (UTC+1), so a deadline stays open all day. */
const endOfDay = (d: Date) => {
  const t = new Date(d.getTime() + 3_600_000);
  return Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() + 1) - 3_600_000;
};

export type ConcoursStatus = "open" | "upcoming" | "past";

/** open: applications still accepted · upcoming: exam ahead, deadline passed or unknown · past */
export function concoursStatus(c: { deadline: Date | string | null; examDate: Date | string | null }, now = Date.now()): ConcoursStatus {
  const deadline = c.deadline ? new Date(c.deadline) : null;
  const exam = c.examDate ? new Date(c.examDate) : null;
  if (deadline && now < endOfDay(deadline)) return "open";
  if (exam && now < endOfDay(exam)) return "upcoming";
  if (!exam && !deadline) return "upcoming";
  // Deadline passed and exam date not announced yet: usually a few weeks to a few months
  if (!exam && deadline && now - endOfDay(deadline) < 120 * DAY) return "upcoming";
  return "past";
}

/** Whole days left until the end of that day (0 = today). */
export const daysLeft = (d: Date | string, now = Date.now()) => Math.max(0, Math.ceil((endOfDay(new Date(d)) - now) / DAY) - 1);

const MONTHS = ["يناير", "فبراير", "مارس", "أبريل", "ماي", "يونيو", "يوليوز", "غشت", "شتنبر", "أكتوبر", "نونبر", "دجنبر"];
export function fmtDate(d: Date | string) {
  const t = new Date(new Date(d).getTime() + 3_600_000);
  return `${t.getUTCDate()} ${MONTHS[t.getUTCMonth()]} ${t.getUTCFullYear()}`;
}

export type Profile = { level: string; field: string; birthYear: number | null };
export type Verdict = { ok: "yes" | "no" | "check"; reasons: string[] };

/**
 * Eligibility against a notice. Approximate: age is counted from the birth year at the exam
 * year, and "check" means the notice data or the profile is incomplete.
 */
export function eligibility(c: { levels: string; fields: string; diplomas?: string; maxAge: number; examDate: Date | string | null; deadline: Date | string | null }, p: Profile): Verdict {
  const reasons: string[] = [];
  let unknown = false;
  const levels = splitKeys(c.levels);
  // No field set on the notice (imported and not reviewed yet): read it from the specialty text
  const fields = splitKeys(c.fields).length ? splitKeys(c.fields) : guessFields(c.diplomas ?? "");

  if (!p.level) unknown = true;
  else if (!levels.length) unknown = true;
  else if (!levels.includes(p.level)) reasons.push(`الشهادة المطلوبة: ${levels.map(levelLabel).join(" أو ")}`);

  if (fields.length) {
    if (!p.field) unknown = true;
    else if (!fields.includes(p.field)) reasons.push(`التخصصات المطلوبة: ${fields.map(fieldLabel).join("، ")}`);
  }

  if (c.maxAge) {
    if (!p.birthYear) unknown = true;
    else {
      const ref = new Date(c.examDate ?? c.deadline ?? Date.now());
      const age = ref.getUTCFullYear() - p.birthYear;
      if (age > c.maxAge) reasons.push(`السن الأقصى: ${c.maxAge} سنة`);
    }
  }
  if (reasons.length) return { ok: "no", reasons };
  return { ok: unknown ? "check" : "yes", reasons: [] };
}

/** Text of the WhatsApp message announcing a concours. */
type ShareInput = {
  title: string; slug: string; posts: number; deadline: Date | string | null; examDate: Date | string | null;
  organizer?: string | null; diplomas?: string | null; levels?: string | null; maxAge?: number | null;
  tests?: string | null; applyUrl?: string | null; ministry?: { name: string } | null;
};

const clipLine = (t: string, n: number) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);

/** WhatsApp message for a notice: the essentials a candidate needs, in WhatsApp markdown. */
export function shareText(c: ShareInput, site: string) {
  const out: string[] = [`📢 *مباراة ${splitTitle(c.title).name}*`];
  const scale = splitTitle(c.title).scale;
  const who = c.organizer || c.ministry?.name;
  if (who) out.push(`🏛️ ${who}`);
  out.push("");

  // Who can apply
  const dipl = (c.diplomas ?? "").replace(/^التخصص:\s*/, "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
  const levels = splitKeys(c.levels ?? "");
  if (dipl.length) out.push(`🎓 *الشهادة والتخصص:* ${clipLine(dipl.join("، "), 220)}`);
  else if (levels.length) out.push(`🎓 *الشهادة:* ${levels.map(levelLabel).join(" أو ")}`);
  if (c.maxAge) out.push(`👤 *السن:* من 18 إلى ${c.maxAge} سنة`);
  if (c.posts) out.push(`👥 *المناصب:* ${c.posts}${scale ? ` · ${scale}` : ""}`);
  else if (scale) out.push(`💼 *الدرجة:* ${scale}`);

  // Dates
  if (c.deadline) {
    const d = daysLeft(c.deadline);
    const left = endOfDay(new Date(c.deadline)) < Date.now() ? " (انتهى)" : d === 0 ? " (اليوم آخر يوم!)" : d <= 7 ? ` (باقي ${d === 1 ? "يوم واحد" : d === 2 ? "يومين" : `${d} أيام`} ⚠️)` : "";
    out.push(`⏳ *آخر أجل للترشيح:* ${fmtDate(c.deadline)}${left}`);
  }
  if (c.examDate) out.push(`📝 *الامتحان الكتابي:* ${fmtDate(c.examDate)}`);

  // Exam content
  const tests = lines(c.tests ?? "").slice(0, 3);
  if (tests.length) {
    out.push("", "📌 *الاختبارات:*");
    tests.forEach((t) => out.push(`▫️ ${clipLine(t, 110)}`));
  }

  out.push("");
  const closed = c.deadline ? endOfDay(new Date(c.deadline)) < Date.now() : false;
  if (c.applyUrl && !closed) out.push(`🔗 *الترشيح:* ${c.applyUrl}`);
  out.push(`✅ *كل التفاصيل + التحضير بامتحانات مصححة:*`, `${site}/concours/${c.slug}`);
  return out.join("\n");
}

/**
 * Fields of study named in a notice's specialty text (Arabic or French), e.g.
 * "الهندسة المعمارية أو العلوم الاقتصادية" → gc, eco. Keyword based: the admin can correct it.
 */
const FIELD_WORDS: [FieldKey, RegExp][] = [
  ["info", /معلومي|برمج|نظم المعلومات|الأنظمة المعلوماتية|ذكاء اصطناعي|الذكاء الاصطناعي|سيبران|الرقمي|informati|développement|logiciel|data|numérique/i],
  ["reseaux", /شبك|اتصالات|réseau|télécom/i],
  ["gestion", /تدبير|محاسب|المالية|مالية|تسيير|الموارد البشرية|تدقيق|gestion|comptab|financ|audit|ressources humaines/i],
  ["eco", /اقتصاد|إحصاء|احصاء|écono|statisti/i],
  ["droit", /قانون|القانون|شريعة|الحقوق|العقود|droit|juridi/i],
  ["gc", /الهندسة المدنية|هندسة مدنية|البناء|بناء|الأشغال العمومية|طبوغراف|تعمير|التعمير|معمار|مساح|رسام|جيوماتي|القناطر|génie civil|topograph|architect|urbanis|bâtiment/i],
  ["indus", /صناع|ميكانيك|كهرباء|كهربائ|إلكترون|الكترون|مركبات|لوجستيك|électr|mécani|industri|logistique|automobile/i],
  ["sante", /الطب|طبيب|أطباء|الطبي|صيدل|صيادل|أسنان|الصحة|صحي|تمريض|بيوطب|ممرض|médec|pharma|santé|infirm|biomédical|dentaire/i],
  ["commerce", /تجارة|التجارة|تسويق|commerce|marketing/i],
  ["secretariat", /سكرتار|secrétari/i],
  ["lettres", /اللغة|لغات|آداب|الآداب|ترجمة|تاريخ|الفنون|فنون|تراث|علوم إنسانية|lettres|langue|traduction|histoire|arts/i],
  ["sciences", /رياضيات|الرياضيات|فيزياء|كيمياء|علوم الحياة|mathém|physique|chimie/i],
  ["agro", /فلاح|زراع|غابات|البيئ|بيئ|agro|agric|environnement|forest/i],
];

export function guessFields(text: string): FieldKey[] {
  if (!text.trim()) return [];
  return FIELD_WORDS.filter(([, re]) => re.test(text)).map(([k]) => k);
}

/** Diploma levels usually required for a grade, from its name ("مهندس دولة من الدرجة الأولى - سلم 11"). */
export function guessLevels(grade: string): LevelKey[] {
  const g = grade.replace(/\s+/g, " ");
  if (/طبيب|صيدلي|جراح أسنان|أستاذ محاضر|أستاذ التعليم العالي|أستاذ باحث/.test(g)) return ["doctorat"];
  if (/مهندس/.test(g)) return ["ing", "master"];
  if (/متصرف من الدرجة الثانية|متصرف من الدرجة 2/.test(g)) return ["master"];
  if (/متصرف من الدرجة الثالثة|متصرف من الدرجة 3/.test(g)) return ["licence"];
  if (/مساعد تقني|مساعد إداري/.test(g)) return ["qualif"];
  if (/تقني من الدرجة الرابعة/.test(g)) return ["tech"];
  if (/تقني من الدرجة الثالثة/.test(g)) return ["bac2"];
  return [];
}

/** "مباراة لتوظيف مهندس دولة من الدرجة الأولى - سلم 11" → { name: "مهندس دولة من الدرجة الأولى", scale: "سلم 11" } */
export function splitTitle(title: string) {
  const scale = /سلم\s*(\d+)/.exec(title)?.[0] ?? "";
  const name = title
    .replace(/^مباراة\s+(?:لتوظيف|لولوج|توظيف)?\s*/, "")
    .replace(/\s*[-–—(]?\s*سلم\s*\d+\s*\)?\s*$/, "")
    .replace(/\s*[-–—]\s*$/, "")
    .trim();
  return { name: name || title, scale };
}

/** Day and short month of a date, for date tiles. */
export function dayMonth(d: Date | string) {
  const t = new Date(new Date(d).getTime() + 3_600_000);
  return { day: t.getUTCDate(), month: MONTHS[t.getUTCMonth()]!, year: t.getUTCFullYear(), key: `${t.getUTCFullYear()}-${t.getUTCMonth()}` };
}
