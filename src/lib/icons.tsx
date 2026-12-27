import {
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  ChartColumn,
  Code2,
  Factory,
  Cog,
  Gavel,
  Globe2,
  Landmark,
  Languages,
  MapPinned,
  Scale,
  Shield,
  Stethoscope,
  Wrench,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";

/** Icons an admin can pick for a track. Keys are stored in Category.icon. */
export const TRACK_ICONS: Record<string, { icon: LucideIcon; label: string }> = {
  cog: { icon: Cog, label: "هندسة" },
  code: { icon: Code2, label: "معلوميات" },
  chart: { icon: ChartColumn, label: "تسيير" },
  scale: { icon: Scale, label: "قانون" },
  calc: { icon: Calculator, label: "اقتصاد ومحاسبة" },
  landmark: { icon: Landmark, label: "إدارة" },
  health: { icon: Stethoscope, label: "صحة" },
  lang: { icon: Languages, label: "لغات" },
  globe: { icon: Globe2, label: "ثقافة عامة" },
  book: { icon: BookOpen, label: "عام" },
  shield: { icon: Shield, label: "أمن وداخلية" },
  gavel: { icon: Gavel, label: "عدل" },
  wrench: { icon: Wrench, label: "تقنيون" },
  map: { icon: MapPinned, label: "طبوغرافيا" },
  briefcase: { icon: Briefcase, label: "سكرتارية" },
  factory: { icon: Factory, label: "صناعة" },
  building: { icon: Building2, label: "إسكان وتعمير" },
  school: { icon: GraduationCap, label: "تعليم" },
};

export function TrackIcon({ name, className }: { name: string; className?: string }) {
  const I = TRACK_ICONS[name]?.icon ?? BookOpen;
  return <I className={className} aria-hidden />;
}
