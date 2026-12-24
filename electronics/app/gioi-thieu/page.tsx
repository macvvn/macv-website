import type { Metadata } from "next"
import { T } from "@/components/confirm"
import { Container, CtaBand } from "@/components/ui"
import { boardGrid as grid, ChipIcon, TraceFlow } from "@/components/board"
import { industries, qualityStages } from "@/lib/content"
import CircuitArt from "@/components/circuit-art"
import PhotoFrame from "@/components/photo"
import { photos } from "@/lib/photos"

// About + quality in one page. Figures come from the factory profile.
// "Gần 30 năm" comes from the factory profile. Never name the factory, its founding
// year or its location here.

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Gần 30 năm kinh nghiệm sản xuất. Nhà xưởng 12.600 m²: SMT có SPI và AOI, 2 line hàn sóng, ép nhựa 250 tấn, 12 line lắp ráp, bốn chốt kiểm tra chất lượng. Lĩnh vực: gia dụng, IoT, chiếu sáng, công suất, công tơ điện.",
}

// The factory profile shows meter boards in volume production today.
const inProduction = "Thiết bị đo & công tơ điện"

const stats = [
  { v: "~30", u: "năm", l: "Kinh nghiệm" },
  { v: "12.600", u: "m²", l: "Nhà xưởng" },
  { v: "12", u: "line", l: "Lắp ráp thành phẩm" },
  { v: "250", u: "tấn", l: "Ép vỏ nhựa tại xưởng" },
]

const products: { t: string; d?: string }[] = [
  { t: "Bo công tơ điện tử", d: "1 pha và 3 pha" },
  { t: "Bo nguồn" },
  { t: "Module RF" },
  { t: "Bo có module Bluetooth" },
]

const stations = [
  { code: "IQC", t: "Kiểm tra đầu vào", items: ["Phòng IQC riêng", "Linh kiện và PCB trước khi vào line"] },
  { code: "SMT", t: "Lắp ráp SMT", items: ["In kem hàn tự động + SPI", "2 × Panasonic NPM-W2", "Reflow 10 vùng nhiệt", "AOI sau reflow"] },
  { code: "DIP", t: "Hàn xuyên lỗ", items: ["2 line hàn sóng", "Hàn tay", "AOI sau hàn sóng"] },
  { code: "MOLD", t: "Ép vỏ nhựa", items: ["2 máy 250 tấn", "Robot gắp servo", "ABS, PC, PA, POM, PP…"] },
  { code: "ASSY", t: "Lắp ráp", items: ["12 line lắp ráp", "1 line 6 robot", "Khắc laser fiber 20 W"] },
  { code: "QC", t: "Kiểm tra & kho", items: ["20 bàn kiểm công tơ", "Phòng sửa lỗi, bảo hành", "Kho 2.520 m², sàn epoxy ESD"] },
]

export default function Page() {
  return (
    <>
      {/* Hero: dark board */}
      <section className="bg-board text-board-text" style={grid}>
        <Container className="grid items-center gap-12 pt-16 md:pt-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow !text-copper-bright">Giới thiệu · Nhà máy · Chất lượng</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-white md:text-5xl">
              Gần 30 năm kinh nghiệm sản xuất, từ PCBA đến thành phẩm
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed">
              Nhà xưởng đang sản xuất hàng loạt bo công tơ điện tử, bo nguồn, module RF và Bluetooth. Cùng dây chuyền đó nhận
              gia công cho sản phẩm của bạn.
            </p>
          </div>
          <CircuitArt className="aspect-[5/4] w-full rounded-lg ring-1 ring-board-line" />
        </Container>
        <Container className="pb-16 md:pb-24">
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l}>
                <dd className="font-mono text-4xl font-medium text-white md:text-5xl">
                  {s.v}
                  <span className="ml-1.5 text-lg text-copper-bright md:text-xl">{s.u}</span>
                </dd>
                <dt className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.14em]">{s.l}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* In volume production */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow">Đang sản xuất hàng loạt</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance">
              Sản phẩm phải đo chính xác và chạy ổn định nhiều năm
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Công tơ điện tử đòi hỏi quy trình sản xuất và kiểm tra chặt chẽ. Đó là loại sản phẩm nhà máy làm hàng ngày,
              kiểm tra trên 20 bàn kiểm công tơ 1 pha và 3 pha. Bo của bạn đi qua cùng quy trình đó.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {products.map((p) => (
                <li key={p.t} className="flex items-center gap-4 bg-sand/50 p-5">
                  <ChipIcon />
                  <div>
                    <p className="font-semibold">{p.t}</p>
                    {p.d && <p className="text-sm text-ink-soft">{p.d}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <PhotoFrame p={photos.pcba} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[8/9] w-full" />
        </Container>
      </section>

      {/* Applications (former /linh-vuc page) */}
      <section id="linh-vuc" className="scroll-mt-28 pb-16 md:pb-24">
        <Container>
          <p className="eyebrow">Lĩnh vực ứng dụng</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance">
            Gia công SMT – PCBA và box build cho các loại sản phẩm
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i, n) => (
              <div key={i.name} className="flex flex-col bg-sand/50 p-7">
                <div className="flex items-center justify-between">
                  <ChipIcon />
                  <span className="font-mono text-xs text-copper">{String(n + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{i.name}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{i.text}</p>
                {i.name === inProduction && (
                  <p className="mt-5 inline-flex items-center gap-2 self-start bg-board px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-copper-bright">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-copper-bright" />
                    Đang sản xuất hàng loạt
                  </p>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Production flow */}
      <section className="bg-sand/50 py-16 md:py-24">
        <Container>
          <p className="eyebrow">Dây chuyền</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance">
            Mọi công đoạn trong một nhà xưởng
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
            PCBA, vỏ nhựa và thành phẩm không phải chuyển qua nhiều nơi. Một đầu mối chịu trách nhiệm chất lượng và tiến độ.
          </p>

          <TraceFlow
            className="mt-12"
            stations={stations.map((s, i) => ({ tag: `${String(i + 1).padStart(2, "0")} · ${s.code}`, title: s.t, items: s.items }))}
          />

          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {[photos.smt, photos.molding, photos.molds, photos.robot, photos.laser, photos.warehouse].map((p) => (
              <PhotoFrame key={p.tag} p={p} sizes="(min-width: 1024px) 33vw, 50vw" className="aspect-[4/3]" />
            ))}
          </div>
        </Container>
      </section>

      {/* Quality: dark board */}
      <section id="chat-luong" className="scroll-mt-28 bg-board py-16 text-board-text md:py-24" style={grid}>
        <Container>
          <p className="eyebrow !text-copper-bright">Chất lượng</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance text-white">
            Bốn chốt kiểm tra, từ linh kiện đến pallet
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {qualityStages.map((q, i) => (
              <li key={q.code} className="bg-[oklch(0.14_0.008_170)] p-7">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="size-4 rounded-full border-[3px] border-copper-bright" />
                  <span className="font-mono text-xs uppercase tracking-[0.14em]">TP{i + 1}</span>
                </div>
                <p className="mt-5 font-mono text-2xl font-medium text-copper-bright">{q.code}</p>
                <h3 className="mt-2 font-semibold text-white">{q.title}</h3>
                <p className="mt-2 text-sm leading-relaxed"><T v={q.text} /></p>
              </li>
            ))}
          </ol>
          <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1.4fr_1fr] lg:items-stretch">
            <p className="text-sm leading-relaxed lg:pr-4">
              SPI và AOI ngay trên line SMT, AOI sau hàn sóng. Phòng IQC, phòng sửa lỗi và phòng bảo hành riêng. Khu thành
              phẩm dùng sàn epoxy chống tĩnh điện.
            </p>
            <PhotoFrame p={photos.meterTest} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[16/9] lg:aspect-auto" />
            <PhotoFrame p={photos.testRoom} sizes="(min-width: 1024px) 28vw, 100vw" className="aspect-[16/9] lg:aspect-auto" />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
