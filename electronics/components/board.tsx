// Shared "electronics" visual language: board grid, chip icon, and a flow of
// stations joined by a copper trace.

import { cn } from "@/lib/utils"

export const boardGrid = {
  backgroundImage:
    "linear-gradient(color-mix(in oklch, var(--color-board-line) 45%, transparent) 1px, transparent 1px)," +
    "linear-gradient(90deg, color-mix(in oklch, var(--color-board-line) 45%, transparent) 1px, transparent 1px)",
  backgroundSize: "24px 24px",
}

export function ChipIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-10 shrink-0", className)} aria-hidden="true">
      <g stroke="var(--color-copper)" strokeWidth="2" strokeLinecap="round">
        {[12, 20, 28].map((p) => (
          <path key={p} d={`M${p} 4v5M${p} 31v5M4 ${p}h5M31 ${p}h5`} />
        ))}
      </g>
      <rect x="9" y="9" width="22" height="22" rx="2" fill="var(--color-board)" />
      <circle cx="14" cy="14" r="1.6" fill="var(--color-board-line)" />
    </svg>
  )
}

export type Station = { tag: string; title: string; text?: React.ReactNode; items?: React.ReactNode[] }

/**
 * Stations on a copper trace: horizontal from `lg` up, vertical below.
 * `cols` sets the desktop column count, e.g. "lg:grid-cols-6".
 */
export function TraceFlow({
  stations,
  tone = "light",
  cols = "lg:grid-cols-6",
  className,
}: {
  stations: Station[]
  tone?: "light" | "dark"
  cols?: string
  className?: string
}) {
  const dark = tone === "dark"
  return (
    <ol className={cn("relative grid gap-8 lg:gap-5", cols, className)}>
      <span
        aria-hidden="true"
        className={cn("absolute left-0 right-0 top-[9px] hidden h-0.5 lg:block", dark ? "bg-copper-bright/50" : "bg-copper/50")}
      />
      {stations.map((s) => (
        <li
          key={s.tag + s.title}
          className={cn("relative border-l-2 pl-6 lg:border-0 lg:pl-0 lg:pt-9", dark ? "border-copper-bright/50" : "border-copper/50")}
        >
          <span
            aria-hidden="true"
            className={cn(
              "absolute -left-[11px] top-0 size-5 rounded-full border-[3px] lg:left-0",
              dark ? "border-copper-bright bg-board" : "border-copper bg-paper"
            )}
          />
          <p className={cn("font-mono text-xs", dark ? "text-copper-bright" : "text-copper")}>{s.tag}</p>
          <h3 className={cn("mt-1.5 font-semibold", dark && "text-white")}>{s.title}</h3>
          {s.text && <p className={cn("mt-2 text-sm leading-relaxed", !dark && "text-ink-soft")}>{s.text}</p>}
          {s.items && (
            <ul className={cn("mt-3 space-y-1.5 text-sm", !dark && "text-ink-soft")}>
              {s.items.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}
