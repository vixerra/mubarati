/** Pure parsers for emploi-public.ma pages (no I/O), shared by the scraper and its checks. */
export const ORIGIN = "https://www.emploi-public.ma";
export const LIST = `${ORIGIN}/ar/${encodeURIComponent("قائمة-المباريات")}`;
export const DETAIL = (id: string) => `${ORIGIN}/ar/${encodeURIComponent("تفاصيل")}/${encodeURIComponent("المباريات")}/${id}`;
export const APPLY = (id: string) => `https://extranet.emploi-public.ma/fr/extranet/depot/concours/${id}`;
export const UA = "Mozilla/5.0 (compatible; MubaratiBot/1.0; +https://www.mubarati.com)";

const MONTHS: Record<string, number> = {
  يناير: 1, فبراير: 2, مارس: 3, أبريل: 4, ابريل: 4, ماي: 5, يونيو: 6, يوليوز: 7, يوليو: 7, غشت: 8,
  شتنبر: 9, أكتوبر: 10, اكتوبر: 10, نونبر: 11, دجنبر: 12,
};

/** "13 يناير 2027 - 16:30" → Date (Morocco time, UTC+1). Without a time, 09:00. */
export function parseArDate(s: string | undefined): Date | null {
  if (!s) return null;
  const m = /(\d{1,2})\s+([\u0600-\u06FF]+)\s+(\d{4})(?:\s*-\s*(\d{1,2}):(\d{2}))?/.exec(s);
  if (!m) return null;
  const mon = MONTHS[m[2]!];
  if (!mon) return null;
  const pad = (n: number | string) => String(n).padStart(2, "0");
  const d = new Date(`${m[3]}-${pad(mon)}-${pad(m[1]!)}T${pad(m[4] ?? 9)}:${m[5] ?? "00"}:00+01:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

const decode = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/[\u064B-\u0652]/g, "") // tashkeel
    .replace(/\s+/g, " ")
    .trim();

const pick = (html: string, re: RegExp) => {
  const m = re.exec(html);
  return m ? decode(m[1]!) : "";
};

export type ListItem = {
  externalId: string; code: string; title: string; organizer: string; logo: string;
  posts: number; deadline: Date | null; examDate: Date | null;
};

/** Parses the cards of one list page. */
export function parseList(html: string): ListItem[] {
  return html
    .split('class="s-item')
    .slice(1)
    .map((card) => {
      const id = /\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})"/.exec(card)?.[1];
      if (!id) return null;
      const footer = card.slice(card.indexOf("card-footer"));
      const logo = /<img src="([^"]+)"/.exec(card)?.[1] ?? "";
      const code = decode(/<code class="announcement-code__value"[^>]*>([\s\S]*?)<\/code>/.exec(card)?.[1] ?? "").replace(/\s/g, "");
      return {
        externalId: id,
        code,
        title: pick(card, /<h2 class="card-title">([\s\S]*?)<\/h2>/),
        organizer: pick(card, /<div class="card-text">([\s\S]*?)<\/div>/),
        logo: logo && !logo.includes("default-image") ? new URL(logo, ORIGIN).href : "",
        posts: Number(/(\d+)\s*(?:منصب|مناصب)/.exec(decode(footer))?.[1] ?? 0),
        deadline: parseArDate(/آخر أجل[^:]*:\s*([^<]+)/.exec(footer)?.[1]),
        examDate: parseArDate(/تاريخ إجراء المباراة\s*:\s*([^<]+)/.exec(footer)?.[1]),
      } satisfies ListItem;
    })
    .filter((x): x is ListItem => !!x && !!x.title);
}

/** "- A - B" (a list in the notice) → "A · B" */
export const cleanList = (s: string) =>
  s.replace(/^[\s\u200e\u200f\-–—‐]+/, "").replace(/\s*[\u200e\u200f]*[-–—‐]\s*(?=\S)/g, " · ").trim();

/** Grade, specialty and publication date from a notice page. */
export function parseDetail(html: string) {
  const li = (label: string) => pick(html, new RegExp(`<span>${label}\\s*:?\\s*</span>\\s*<strong[^>]*>([\\s\\S]*?)</strong>`));
  const h3 = (label: string) => pick(html, new RegExp(`<span>${label}</span>([\\s\\S]*?)</h3>`));
  return {
    grade: li("الدرجة"),
    specialty: cleanList(li("تخصص")),
    publishedAt: parseArDate(h3("تاريخ النشر")),
    deadline: parseArDate(h3("آخر أجل لإيداع الترشيحات")),
    examDate: parseArDate(h3("تاريخ إجراء المباراة")),
  };
}

// ───────────── Guesses used when turning a notice into a Concours ─────────────

const MINISTRY_HINTS: [RegExp, string][] = [
  [/الاقتصاد والمالية|المالية|الخزينة|الجمارك|الضرائب/, "finances"],
  [/وزارة الداخلية/, "interieur"],
  [/وزارة العدل/, "justice"],
  [/الصناعة/, "industrie"],
  [/إعداد التراب|التعمير|الإسكان/, "habitat"],
  [/الشؤون الخارجية/, "affaires-etrangeres"],
  [/الصحة/, "sante"],
  [/التربية الوطنية|الأكاديمية الجهوية/, "education"],
];
const GRADE_HINTS: [RegExp, string][] = [
  [/مساعد تقني من الدرجة الثانية/, "asst2"],
  [/تقني من الدرجة الرابعة/, "tech4"],
  [/تقني من الدرجة الثالثة/, "tech3"],
  [/تقني من الدرجة الثانية/, "tech2"],
  [/تقني من الدرجة الأولى/, "tech1"],
  [/مهندس/, "ing"],
  [/متصرف من الدرجة الثالثة/, "adm3"],
  [/متصرف من الدرجة الثانية/, "adm2"],
  [/ملحق.{0,6}قضائي/, "attache"],
  [/كاتب الشؤون الخارجية/, "secae"],
  [/مستشار الشؤون الخارجية/, "consae"],
];

export const guessMinistrySlug = (organizer: string) => MINISTRY_HINTS.find(([re]) => re.test(organizer))?.[1] ?? null;
export const guessGradeSlug = (text: string) => GRADE_HINTS.find(([re]) => re.test(text))?.[1] ?? null;
