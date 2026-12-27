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
export function eligibility(c: { levels: string; fields: string; maxAge: number; examDate: Date | string | null; deadline: Date | string | null }, p: Profile): Verdict {
  const reasons: string[] = [];
  let unknown = false;
  const levels = splitKeys(c.levels);
  const fields = splitKeys(c.fields);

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
export function shareText(c: { title: string; slug: string; posts: number; deadline: Date | string | null; examDate: Date | string | null }, site: string) {
  const parts = [`📢 ${c.title}`];
  if (c.posts) parts.push(`${c.posts} منصبا`);
  if (c.deadline) parts.push(`آخر أجل للترشيح: ${fmtDate(c.deadline)}`);
  if (c.examDate) parts.push(`تاريخ الامتحان: ${fmtDate(c.examDate)}`);
  parts.push(`التفاصيل والتحضير: ${site}/concours/${c.slug}`);
  return parts.join("\n");
}
