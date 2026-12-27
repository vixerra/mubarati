import { Lightbulb } from "lucide-react";

import { DIAGRAM_TYPES, LessonDiagram, parseDiagram, type Diagram, type DiagramType } from "~/components/lesson-diagram";
import { cn } from "~/lib/utils";

/**
 * Lesson text format (plain text, one item per line):
 *   # Section title        → a section heading
 *   ! Something to know    → highlighted "likely in the exam" tip
 *   Term: explanation      → key point; a short term before ":" is shown in bold
 *   @org | @mind | @flow | @pyramid Title … @end → a diagram (see lesson-diagram.tsx)
 * Lessons written before this format (one point per line) still render as a numbered list.
 */
export type Block =
  | { kind: "h"; text: string }
  | { kind: "tip"; text: string }
  | { kind: "pt"; term?: string; text: string }
  | { kind: "dia"; d: Diagram };

export function parseLesson(content: string): Block[] {
  const lines = content.split("\n").map((l) => l.trim()).filter(Boolean);
  const out: Block[] = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]!;
    const dia = /^@(\w+)\s*(.*)$/.exec(l);
    if (dia && DIAGRAM_TYPES.includes(dia[1] as DiagramType)) {
      const body: string[] = [];
      while (++i < lines.length && lines[i] !== "@end") body.push(lines[i]!);
      out.push({ kind: "dia", d: parseDiagram(dia[1] as DiagramType, dia[2]!.trim(), body) });
      continue;
    }
    if (l.startsWith("#")) { out.push({ kind: "h", text: l.replace(/^#+\s*/, "") }); continue; }
    if (l.startsWith("!")) { out.push({ kind: "tip", text: l.replace(/^!\s*/, "") }); continue; }
    const m = /^([^:：]{1,40})\s*[:：]\s+(.+)$/.exec(l);
    out.push(m ? { kind: "pt", term: m[1]!.trim(), text: m[2]!.trim() } : { kind: "pt", text: l });
  }
  return out;
}

export function lessonStats(content: string) {
  const b = parseLesson(content);
  const points = b.filter((x) => x.kind === "pt").length;
  const tips = b.filter((x) => x.kind === "tip").length;
  const sections = b.filter((x) => x.kind === "h").length;
  const diagrams = b.filter((x) => x.kind === "dia").length;
  const words = content.split(/\s+/).filter(Boolean).length;
  return { points, tips, sections, diagrams, minutes: Math.max(1, Math.round(words / 160)) };
}

export function LessonBody({ content, lang }: { content: string; lang: string }) {
  const blocks = parseLesson(content);
  const fr = lang !== "ar";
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
              b.kind === "dia" ? (
                <li key={i} className="list-none"><LessonDiagram d={b.d} /></li>
              ) : b.kind === "tip" ? (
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
