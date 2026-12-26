import { Lightbulb } from "lucide-react";

import { cn } from "~/lib/utils";

/**
 * Lesson text format (plain text, one item per line):
 *   # Section title        → a section heading
 *   ! Something to know    → highlighted "likely in the exam" tip
 *   Term: explanation      → key point; a short term before ":" is shown in bold
 * Lessons written before this format (one point per line) still render as a numbered list.
 */
export type Block =
  | { kind: "h"; text: string }
  | { kind: "tip"; text: string }
  | { kind: "pt"; term?: string; text: string };

export function parseLesson(content: string): Block[] {
  return content
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l): Block => {
      if (l.startsWith("#")) return { kind: "h", text: l.replace(/^#+\s*/, "") };
      if (l.startsWith("!")) return { kind: "tip", text: l.replace(/^!\s*/, "") };
      const m = /^([^:：]{1,40})\s*[:：]\s+(.+)$/.exec(l);
      return m ? { kind: "pt", term: m[1]!.trim(), text: m[2]!.trim() } : { kind: "pt", text: l };
    });
}

export function lessonStats(content: string) {
  const b = parseLesson(content);
  const points = b.filter((x) => x.kind === "pt").length;
  const tips = b.filter((x) => x.kind === "tip").length;
  const sections = b.filter((x) => x.kind === "h").length;
  const words = content.split(/\s+/).filter(Boolean).length;
  return { points, tips, sections, minutes: Math.max(1, Math.round(words / 160)) };
}

export function LessonBody({ content, lang }: { content: string; lang: string }) {
  const blocks = parseLesson(content);
  const fr = lang === "fr";
  // Group into sections so each heading gets its own card
  const sections: { title?: string; items: Block[] }[] = [];
  for (const b of blocks) {
    if (b.kind === "h") sections.push({ title: b.text, items: [] });
    else {
      if (!sections.length) sections.push({ items: [] });
      sections.at(-1)!.items.push(b);
    }
  }
  let n = 0;
  return (
    <div className="space-y-5" dir={fr ? "ltr" : "rtl"}>
      {sections.map((s, si) => (
        <section key={si} className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] sm:p-7">
          {s.title && <h2 className="mb-4 flex items-center gap-2 text-lg font-bold"><span className="h-5 w-1 rounded-full bg-brand-600" />{s.title}</h2>}
          <ul className="space-y-3">
            {s.items.map((b, i) =>
              b.kind === "tip" ? (
                <li key={i} className="flex gap-3 rounded-xl bg-sun-soft p-3.5 text-[16px] leading-relaxed">
                  <Lightbulb className="mt-1 size-5 shrink-0 text-sun" />
                  <span><b className="text-warn">{fr ? "À retenir pour l'examen : " : "مهم للامتحان: "}</b>{b.text}</span>
                </li>
              ) : (
                <li key={i} className="flex gap-3">
                  <span className={cn("grid size-7 shrink-0 place-items-center rounded-lg bg-brand-50 text-sm font-semibold text-brand-600")}>{++n}</span>
                  <span className="pt-0.5 text-[16.5px] leading-relaxed">
                    {b.kind === "pt" && b.term && <b className="text-ink">{b.term}: </b>}
                    {b.text}
                  </span>
                </li>
              ),
            )}
          </ul>
        </section>
      ))}
    </div>
  );
}
