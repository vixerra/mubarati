export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const dateFmt = new Intl.DateTimeFormat("ar-MA", { day: "numeric", month: "long", year: "numeric" });
const dateTimeFmt = new Intl.DateTimeFormat("ar-MA", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const numFmt = new Intl.NumberFormat("ar-MA");

export const fmtDate = (d: Date | string | null | undefined) => (d ? dateFmt.format(new Date(d)) : "—");
export const fmtDateTime = (d: Date | string | null | undefined) => (d ? dateTimeFmt.format(new Date(d)) : "—");
export const fmtNum = (n: number) => numFmt.format(n);
export const fmtMAD = (n: number) => `${numFmt.format(n)} درهم`;

export const daysLeft = (d: Date | string) => Math.max(0, Math.ceil((new Date(d).getTime() - Date.now()) / 86_400_000));

export const scoreTone = (s: number) => (s >= 14 ? "ok" : s >= 10 ? "warn" : "bad");
/** Text colour class for a score out of 20 */
export const scoreText = (s: number) => ({ ok: "text-ok", warn: "text-warn", bad: "text-bad" } as const)[scoreTone(s)];

export const LANG_LABEL: Record<string, string> = { ar: "بالعربية", fr: "بالفرنسية", en: "بالإنجليزية" };

/**
 * Questions drawn per attempt. An explicit value wins; otherwise small banks are taken whole
 * and larger banks give about two thirds (at least 10), so every attempt is a different paper.
 */
export const perAttempt = (pool: number, setting: number) =>
  setting > 0 ? Math.min(setting, pool) : pool <= 10 ? pool : Math.max(10, Math.round(pool * 0.65));

/** Fisher–Yates shuffle, returning a new array. */
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
