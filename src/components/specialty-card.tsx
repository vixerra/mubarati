import { ArrowLeft, BookOpen, ListChecks } from "lucide-react";
import Link from "next/link";

import { TrackIcon } from "~/lib/icons";

export type SpecialtyCardData = {
  slug: string;
  name: string;
  icon: string;
  description: string;
  tag?: string; // ministry or grade name, shown above the title
  exams: number;
  questions: number;
  lessons: number;
};

export function SpecialtyCard({ s }: { s: SpecialtyCardData }) {
  return (
    <Link href={`/tracks/${s.slug}`} className="group">
      <div className="ring-glow flex h-full flex-col rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-card)] transition-all group-hover:-translate-y-1 group-hover:shadow-[var(--shadow-pop)]">
        <div className="flex items-start justify-between gap-3">
          <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"><TrackIcon name={s.icon} className="size-6" /></span>
          {s.tag && <span className="rounded-full bg-subtle px-2.5 py-1 text-xs font-medium text-muted">{s.tag}</span>}
        </div>
        <h3 className="mt-5 text-lg font-bold">{s.name}</h3>
        <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-muted">{s.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-4 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5"><ListChecks className="size-4" />{s.exams} امتحانات</span>
          <span>{s.questions} سؤالا</span>
          <span className="inline-flex items-center gap-1.5"><BookOpen className="size-4" />{s.lessons} دروس</span>
          <ArrowLeft className="ms-auto size-4 transition-transform group-hover:-translate-x-1 group-hover:text-brand-600" />
        </div>
      </div>
    </Link>
  );
}

/** Prisma include that gives everything SpecialtyCard needs. */
export const specialtyInclude = {
  exams: { where: { published: true }, select: { _count: { select: { questions: true } } } },
  _count: { select: { lessons: { where: { published: true } } } },
} as const;

export function toCard(
  c: { slug: string; name: string; icon: string; description: string; exams: { _count: { questions: number } }[]; _count: { lessons: number } },
  tag?: string,
): SpecialtyCardData {
  return { slug: c.slug, name: c.name, icon: c.icon, description: c.description, tag, exams: c.exams.length, questions: c.exams.reduce((a, e) => a + e._count.questions, 0), lessons: c._count.lessons };
}
