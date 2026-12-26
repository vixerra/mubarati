import { ChevronLeft } from "lucide-react";

import { cn } from "~/lib/utils";

/**
 * Diagrams inside a lesson. Written in the lesson text as:
 *
 *   @org Title            @mind Title           @flow Title            @pyramid Title
 *   Root box              Central idea          - Step: detail         - Top level: detail
 *   ~ Attached body       - Axis                - Step: detail         - Next level: detail
 *   - Department          -- point              @end                   @end
 *   -- Sub-unit           @end
 *   @end
 *
 * Depth = number of leading dashes. "Label: detail" puts the detail in smaller text.
 */
export type DiagramType = "org" | "mind" | "flow" | "pyramid";
export type DNode = { text: string; desc?: string; children: DNode[] };
export type Diagram = { type: DiagramType; title: string; root?: string; side: string[]; nodes: DNode[] };

export const DIAGRAM_TYPES: DiagramType[] = ["org", "mind", "flow", "pyramid"];

const split = (s: string): { text: string; desc?: string } => {
  const m = /^([^:：]{1,60})\s*[:：]\s+(.+)$/.exec(s);
  return m ? { text: m[1]!.trim(), desc: m[2]!.trim() } : { text: s };
};

/** Lines between "@type Title" and "@end" (already trimmed) → a diagram. */
export function parseDiagram(type: DiagramType, title: string, lines: string[]): Diagram {
  const d: Diagram = { type, title, side: [], nodes: [] };
  const stack: DNode[] = [];
  for (const l of lines) {
    if (l.startsWith("~")) { d.side.push(l.replace(/^~\s*/, "")); continue; }
    const dash = /^(-+)\s*(.*)$/.exec(l);
    if (!dash) { d.root = l; continue; }
    const depth = dash[1]!.length;
    const node: DNode = { ...split(dash[2]!), children: [] };
    stack.length = Math.min(stack.length, depth - 1);
    const parent = stack[depth - 2];
    (parent ? parent.children : d.nodes).push(node);
    stack[depth - 1] = node;
  }
  return d;
}

export function LessonDiagram({ d }: { d: Diagram }) {
  return (
    <figure className="my-2 overflow-hidden rounded-2xl border border-line bg-subtle/60 p-4 sm:p-6">
      {d.title && <figcaption className="mb-4 text-center text-sm font-semibold text-muted">{d.title}</figcaption>}
      {d.type === "org" && <Org d={d} />}
      {d.type === "mind" && <Mind d={d} />}
      {d.type === "flow" && <Flow d={d} />}
      {d.type === "pyramid" && <Pyramid d={d} />}
    </figure>
  );
}

/* ───────── Organisation chart ───────── */
function Org({ d }: { d: Diagram }) {
  return (
    <div className="flex flex-col items-center">
      {d.root && <div className="rounded-xl bg-brand-600 px-5 py-2.5 text-center font-bold text-white shadow-sm">{d.root}</div>}
      {d.side.length > 0 && (
        <>
          <span className="h-3 w-0.5 bg-brand-200" />
          <div className="flex flex-wrap justify-center gap-2">
            {d.side.map((s) => <span key={s} className="rounded-lg border border-dashed border-brand-300 bg-white px-3 py-1.5 text-center text-xs font-medium text-brand-700">{s}</span>)}
          </div>
        </>
      )}
      {d.nodes.length > 0 && <span className="h-4 w-0.5 bg-brand-200" />}
      {/* Phones: a vertical tree on the start side. Larger screens: a top bar with cards hanging from it. */}
      <ul className="grid grid-cols-1 w-full gap-3 border-s-2 border-brand-200 ps-4 sm:grid-cols-2 sm:border-s-0 sm:border-t-2 sm:ps-0 sm:pt-4 lg:grid-cols-3">
        {d.nodes.map((n) => (
          <li key={n.text} className="relative rounded-xl border border-line bg-white p-3.5 shadow-[var(--shadow-card)] before:absolute before:top-5 before:-start-4 before:h-0.5 before:w-4 before:bg-brand-200 sm:before:-top-4 sm:before:start-1/2 sm:before:h-4 sm:before:w-0.5 sm:nth-[n+3]:before:hidden lg:nth-[n+3]:before:block lg:nth-[n+4]:before:hidden">
            <p className="font-semibold leading-snug">{n.text}</p>
            {n.desc && <p className="mt-0.5 text-xs text-muted">{n.desc}</p>}
            {n.children.length > 0 && <Tree nodes={n.children} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Tree({ nodes }: { nodes: DNode[] }) {
  return (
    <ul className="mt-2 space-y-1.5 border-s border-line ps-3">
      {nodes.map((c) => (
        <li key={c.text} className="text-sm leading-snug">
          <span className="text-ink">{c.text}</span>
          {c.desc && <span className="text-muted"> — {c.desc}</span>}
          {c.children.length > 0 && <Tree nodes={c.children} />}
        </li>
      ))}
    </ul>
  );
}

/* ───────── Mind map: the axes of a course ───────── */
const TONES = [
  "border-t-brand-600 [--dot:var(--color-brand-600)]",
  "border-t-emerald-600 [--dot:var(--color-emerald-600)]",
  "border-t-amber-500 [--dot:var(--color-amber-500)]",
  "border-t-rose-600 [--dot:var(--color-rose-600)]",
  "border-t-violet-600 [--dot:var(--color-violet-600)]",
  "border-t-cyan-600 [--dot:var(--color-cyan-600)]",
];

function Mind({ d }: { d: Diagram }) {
  return (
    <div className="flex flex-col items-center">
      {d.root && <div className="rounded-full bg-ink px-6 py-3 text-center font-bold text-white shadow-sm">{d.root}</div>}
      <span className="h-4 w-0.5 bg-line" />
      <ol className="grid grid-cols-1 w-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {d.nodes.map((n, i) => (
          <li key={n.text} className={cn("rounded-xl border border-t-4 border-line bg-white p-4 shadow-[var(--shadow-card)]", TONES[i % TONES.length])}>
            <p className="flex items-center gap-2 font-semibold">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[var(--dot)] text-xs font-bold text-white">{i + 1}</span>
              {n.text}
            </p>
            {n.desc && <p className="mt-1 text-xs text-muted">{n.desc}</p>}
            {n.children.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {n.children.map((c) => <li key={c.text} className="rounded-lg bg-subtle px-2.5 py-1 text-[13px] leading-snug">{c.text}{c.desc && <span className="text-muted"> · {c.desc}</span>}</li>)}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ───────── Steps of a procedure ───────── */
function Flow({ d }: { d: Diagram }) {
  const n = d.nodes.length;
  return (
    <ol className={cn("grid gap-0 lg:gap-3", n <= 6 && "lg:auto-cols-fr lg:grid-flow-col")}>
      {d.nodes.map((s, i) => (
        <li key={s.text} className="relative flex gap-3 pb-4 last:pb-0 lg:flex-col lg:items-center lg:pb-0 lg:text-center">
          {/* phones: vertical line linking the numbers */}
          {i < n - 1 && <span className="absolute top-8 bottom-0 start-[15px] w-0.5 bg-brand-200 lg:hidden" />}
          <span className="relative z-10 grid size-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
          <div className="min-w-0 flex-1 rounded-xl border border-line bg-white p-3 lg:w-full">
            <p className="font-semibold leading-snug">{s.text}</p>
            {s.desc && <p className="mt-0.5 text-[13px] text-muted">{s.desc}</p>}
          </div>
          {i < n - 1 && n <= 6 && <ChevronLeft className="absolute top-1.5 -end-3 hidden size-5 text-brand-300 ltr:rotate-180 lg:block" />}
        </li>
      ))}
    </ol>
  );
}

/* ───────── Hierarchy (norms, courts, levels) ───────── */
const SHADES = ["bg-brand-900 text-white", "bg-brand-700 text-white", "bg-brand-600 text-white", "bg-brand-500 text-white", "bg-brand-200 text-brand-900", "bg-brand-100 text-brand-900", "bg-brand-50 text-brand-900"];

function Pyramid({ d }: { d: Diagram }) {
  const n = d.nodes.length;
  return (
    <ol className="flex flex-col items-center gap-1.5">
      {d.nodes.map((s, i) => (
        <li
          key={s.text}
          style={{ ["--w" as string]: `${n > 1 ? 45 + (55 * i) / (n - 1) : 100}%` }}
          className={cn("w-full rounded-lg px-4 py-2.5 text-center sm:w-[var(--w)]", SHADES[Math.min(i, SHADES.length - 1)])}
        >
          <p className="font-semibold leading-snug">{s.text}</p>
          {s.desc && <p className="text-[13px] opacity-85">{s.desc}</p>}
        </li>
      ))}
    </ol>
  );
}
