import type { Metadata } from "next"
import { T } from "@/components/confirm"
import { TraceFlow } from "@/components/board"
import { Container, CtaBand, PageHero, Readouts } from "@/components/ui"
import { capabilityGroups } from "@/lib/content"
import PhotoFrame from "@/components/photo"
import { photos } from "@/lib/photos"

export const metadata: Metadata = {
  title: "Năng lực sản xuất",
  description: "Thiết bị và giới hạn kỹ thuật: line SMT, DIP, lắp ráp, ép nhựa và kiểm tra tại MACV Electronics.",
}

// SMT line, in machine order, from the factory profile.
const smtLine = [
  { tag: "IN", title: "Loader", text: "Nạp PCB vào line" },
  { tag: "PRINT", title: "In kem hàn", text: "GKG G5 · bo 50 × 50 – 400 × 340 mm" },
  { tag: "SPI", title: "Kiểm tra kem hàn", text: "Sinic-Tek InSPIre-510" },
  { tag: "PNP 1", title: "Mounter 1", text: "Panasonic NPM-W2" },
  { tag: "PNP 2", title: "Mounter 2", text: "Panasonic NPM-W2" },
  { tag: "REFLOW", title: "Lò reflow", text: "JT TEA-1000 · 10 vùng nhiệt" },
  { tag: "AOI", title: "Kiểm tra quang học", text: "Magic Ray V5000H" },
  { tag: "OUT", title: "Unloader", text: "Ra bo cuối line" },
]

const codes: Record<string, string> = {
  "Lắp ráp SMT": "SMT",
  DIP: "DIP",
  "Lắp ráp thành phẩm": "ASSY",
  "Ép nhựa": "MOLD",
  "Kiểm tra": "QC",
  "Nhà xưởng & thời gian": "FAB",
}

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Năng lực sản xuất"
        title="Thiết bị và giới hạn kỹ thuật"
        lead="Thông số dùng để báo giá và rà soát DFM. Thiết kế vượt các giới hạn này, cứ hỏi: chúng tôi nói thẳng làm được hay không."
      >
        <Readouts
          items={[
            { value: "1", unit: "line", label: "SMT, SPI + AOI" },
            { value: "2", unit: "line", label: "Hàn sóng" },
            { value: "12", unit: "line", label: "Lắp ráp" },
            { value: "2×250", unit: "tấn", label: "Ép nhựa" },
          ]}
        />
      </PageHero>

      {/* SMT line diagram */}
      <section className="bg-sand/50 py-16 md:py-20">
        <Container>
          <p className="eyebrow">Line SMT</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Cấu hình line, theo thứ tự máy</h2>
          <TraceFlow className="mt-10" cols="lg:grid-cols-8" stations={smtLine} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
            <PhotoFrame p={photos.smt} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/3] sm:col-span-2 lg:col-span-1 lg:aspect-auto lg:h-80" />
            <PhotoFrame p={photos.robot} sizes="(min-width: 1024px) 30vw, 50vw" className="aspect-[4/3] lg:aspect-auto lg:h-80" />
            <PhotoFrame p={photos.molding} sizes="(min-width: 1024px) 30vw, 50vw" className="aspect-[4/3] lg:aspect-auto lg:h-80" />
          </div>
        </Container>
      </section>

      {/* Datasheet cards */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          {capabilityGroups.map((g) => (
            <div key={g.title} className="bg-sand/40">
              <div className="flex items-center justify-between bg-board px-6 py-4 text-board-text">
                <h2 className="font-semibold text-white">{g.title}</h2>
                <span className="font-mono text-xs tracking-[0.14em] text-copper-bright">{codes[g.title] ?? ""}</span>
              </div>
              <dl className="px-6 py-2">
                {g.rows.map((r) => (
                  <div key={r.label} className="flex items-baseline gap-3 py-2.5 text-sm">
                    <dt className="shrink-0 text-ink-soft">{r.label}</dt>
                    <span aria-hidden="true" className="min-w-6 flex-1 -translate-y-[3px] border-b border-dotted border-ink-soft/40" />
                    <dd className="text-right font-medium tabular-nums"><T v={r.value} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
