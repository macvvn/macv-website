import { T } from "@/components/confirm"
import type { Txt } from "@/lib/content"

// Key specs drawn as an IC on a PCB: each spec is one pin, with copper pins
// and traces on both sides. Rows stack, so any number of specs fits.

const gridBg = {
  backgroundImage:
    "linear-gradient(color-mix(in oklch, var(--color-board-line) 55%, transparent) 1px, transparent 1px)," +
    "linear-gradient(90deg, color-mix(in oklch, var(--color-board-line) 55%, transparent) 1px, transparent 1px)",
  backgroundSize: "20px 20px",
}

const body = "bg-[oklch(0.14_0.008_170)]"

function Lead({ side }: { side: "left" | "right" }) {
  const via = <span className="size-2.5 shrink-0 rounded-full border-2 border-copper-bright bg-board" />
  const trace = <span className="h-0.5 flex-1 bg-copper/60" />
  const pin = <span className="h-2.5 w-3.5 shrink-0 bg-copper-bright" />
  return (
    <div aria-hidden="true" className={`flex flex-1 items-center ${side === "left" ? "pl-4" : "pr-4"}`}>
      {side === "left" ? <>{via}{trace}{pin}</> : <>{pin}{trace}{via}</>}
    </div>
  )
}

export default function SpecChip({ code, specs }: { code: string; specs: { label: string; value: Txt }[] }) {
  return (
    <div
      className="relative self-start rounded-lg border border-board-line bg-board py-7 text-board-text shadow-[12px_12px_0_var(--color-sand)]"
      style={gridBg}
    >
      {/* mounting holes */}
      {["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"].map((p) => (
        <span key={p} aria-hidden="true" className={`absolute ${p} size-3 rounded-full border-2 border-copper/70 bg-sand`} />
      ))}

      {/* package top: pin-1 mark and part marking */}
      <div className="flex">
        <div className="flex-1" />
        <div className={`${body} flex w-[72%] items-center gap-3 rounded-t-md px-6 pb-3 pt-5`}>
          <span aria-hidden="true" className="size-2.5 rounded-full bg-board-line" />
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em]">MACV · {code}</span>
          <span className="ml-auto font-mono text-[0.68rem] uppercase tracking-[0.16em] text-copper-bright">Spec</span>
        </div>
        <div className="flex-1" />
      </div>

      <dl>
        {specs.map((sp, i) => (
          <div key={sp.label} className="flex items-stretch">
            <Lead side="left" />
            <div className={`${body} w-[72%] border-t border-white/5 px-6 py-3.5`}>
              <dt className="font-mono text-[0.68rem] uppercase tracking-[0.12em]">
                <span className="mr-2 text-copper-bright">{String(i + 1).padStart(2, "0")}</span>
                {sp.label}
              </dt>
              <dd className="mt-1.5 text-lg font-medium text-white"><T v={sp.value} /></dd>
            </div>
            <Lead side="right" />
          </div>
        ))}
      </dl>

      {/* package bottom */}
      <div className="flex">
        <div className="flex-1" />
        <div className={`${body} h-5 w-[72%] rounded-b-md`} />
        <div className="flex-1" />
      </div>
    </div>
  )
}
