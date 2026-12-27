import { Gift, Wallet } from "lucide-react";

/** Estimated pay and social benefits, shown on ministry and specialty pages. */

const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); // narrow no-break space keeps digit groups in order inside RTL text

export const PAY_DISCLAIMER =
  "أرقام تقديرية للأجر الصافي الشهري (موظف أعزب، حسب محاكيات الأجور لسنة 2026)، تتغير حسب منطقة التعيين والوضعية العائلية والأقدمية والتعويضات الخاصة بكل إدارة.";

export function salaryLabel(min: number, max: number) {
  if (!min) return "";
  return max > min ? `من ${fmt(min)} إلى ${fmt(max)} درهم` : `حوالي ${fmt(min)} درهم`;
}

/** Compact chip, e.g. on the ministry page next to the grade. */
export function SalaryChip({ min, max }: { min: number; max: number }) {
  const label = salaryLabel(min, max);
  if (!label) return null;
  return (
    <p className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-3 py-1 text-xs font-semibold text-ok">
      <Wallet className="size-3.5" />
      الأجر الصافي: {label} شهريا
    </p>
  );
}

/** Full card: grade range, notes, and the disclaimer. */
export function SalaryCard({ min, max, notes }: { min: number; max: number; notes: string[] }) {
  const label = salaryLabel(min, max);
  if (!label && !notes.some(Boolean)) return null;
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <div className="flex items-start gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ok-soft text-ok"><Wallet className="size-4" /></span>
        <div className="min-w-0">
          <p className="text-xs text-muted">الأجر الصافي الشهري التقديري</p>
          {label && <p className="mt-0.5 text-lg font-bold tabular-nums">{label}</p>}
          {label && max > min && <p className="text-xs text-muted">من الرتبة الأولى إلى آخر رتبة في الدرجة، قبل الترقية إلى الدرجة الموالية</p>}
          {notes.filter(Boolean).map((n) => <p key={n} className="mt-2 text-sm leading-relaxed">{n}</p>)}
        </div>
      </div>
      <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-muted">{PAY_DISCLAIMER}</p>
    </div>
  );
}

/** Ministry bonuses and social benefits, one item per line. */
export function BenefitsList({ text, title = "المنح والامتيازات الاجتماعية" }: { text: string; title?: string }) {
  const items = text.split("\n").map((l) => l.trim()).filter(Boolean);
  if (!items.length) return null;
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <div className="flex items-center gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-600"><Gift className="size-4" /></span>
        <p className="font-semibold">{title}</p>
      </div>
      <ul className="mt-3 grid gap-2 text-sm leading-relaxed">
        {items.map((it) => (
          <li key={it} className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600" />{it}</li>
        ))}
      </ul>
    </div>
  );
}
