import { TrackIcon } from "~/lib/icons";
import { cn } from "~/lib/utils";

const SIZES = {
  sm: { box: "size-9 rounded-xl", icon: "size-5" },
  md: { box: "size-11 rounded-xl", icon: "size-5" },
  lg: { box: "size-16 rounded-2xl", icon: "size-8" },
} as const;

/** A ministry's logo when the admin uploaded one, otherwise its icon on a solid tile. */
export function MinistryMark({ logo, icon, name, size = "md", tone = "solid", className }: {
  logo?: string | null;
  icon: string;
  name?: string;
  size?: keyof typeof SIZES;
  tone?: "solid" | "soft";
  className?: string;
}) {
  const s = SIZES[size];
  if (logo) {
    return (
      <span className={cn("grid shrink-0 place-items-center overflow-hidden border border-line bg-white p-1 shadow-sm", s.box, className)}>
        {/* eslint-disable-next-line @next/next/no-img-element -- small stored image (data URL) */}
        <img src={logo} alt={name ? `شعار ${name}` : ""} className="size-full object-contain" loading="lazy" decoding="async" />
      </span>
    );
  }
  return (
    <span className={cn("grid shrink-0 place-items-center", s.box, tone === "solid" ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600", className)}>
      <TrackIcon name={icon} className={s.icon} />
    </span>
  );
}
