/**
 * The Mubarati mark: the loop of the Arabic letter mim (م, first letter of مباراتي) carried
 * on by a rising stroke, with an amber dot for the goal reached. Navy tile, white strokes.
 * The same drawing is exported as public/brand/mark.svg and the app icons (scripts/brand-icons.cjs).
 */
export const BRAND = { navy: "#172554", amber: "#f59e0b" } as const;

export function BrandMark({ className = "size-9", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <rect width="64" height="64" rx="15" fill={BRAND.navy} />
      <circle cx="23" cy="38" r="7.5" fill="none" stroke="#fff" strokeWidth="5.5" />
      <path d="M29 43.5L45 21" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="48.5" cy="16" r="4.5" fill={BRAND.amber} />
    </svg>
  );
}
