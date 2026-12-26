import type { Metadata } from "next"
import Link from "next/link"
import { pageMeta } from "@/lib/seo"
import PhotoFrame from "@/components/photo"
import RfqForm from "@/components/rfq-form"
import RfqPanel from "@/components/rfq-panel"
import { T } from "@/components/confirm"
import { Container, Readouts } from "@/components/ui"
import { boardGrid, ChipIcon, TraceFlow } from "@/components/board"
import { childServices, industries, pages, process, serviceHref, stats, topServices, whyMacv } from "@/lib/content"
import { photos } from "@/lib/photos"

export const metadata: Metadata = pageMeta("/")

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-board text-board-text" style={boardGrid}>
        <Container className="grid items-center gap-12 pt-14 md:pt-20 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="eyebrow !text-copper-bright">EMS · Việt Nam</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.12] tracking-tight text-balance text-white md:text-[3.2rem]">
              Gia công SMT – PCBA và box build.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed">
              PCBA trọn gói hoặc khách cấp linh kiện, stencil, thiết kế mạch, mua linh kiện BOM, lắp ráp thành phẩm.
              Gửi Gerber + BOM để nhận báo giá.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#bao-gia" className="bg-copper px-6 py-3.5 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-copper-bright">
                Gửi file báo giá ↓
              </a>
              <Link href={pages.capabilities.href} className="border border-board-text/40 px-6 py-3.5 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-ink">
                Năng lực
              </Link>
            </div>
          </div>
          <PhotoFrame p={photos.smt} priority sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] w-full rounded-lg ring-1 ring-board-line" />
        </Container>

        <Container className="pb-14 md:pb-20">
          <Readouts items={stats} />
        </Container>
      </section>

      {/* Services */}
      <section className="py-14 md:py-20">
        <Container>
          <p className="eyebrow">Dịch vụ</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {topServices.map((s) => {
              const kids = childServices(s.slug)
              return (
                <div key={s.slug} className="group relative flex flex-col bg-sand/50 p-7 transition-colors hover:bg-sand">
                  <span className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-copper"><span aria-hidden="true" className="h-2 w-3 bg-copper" />{s.code}</span>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight">
                    <Link href={serviceHref(s)} className="after:absolute after:inset-0">{s.name}</Link>
                  </h2>
                  <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{s.short}</p>
                  {kids.length > 0 && (
                    <ul className="relative z-10 mt-4 space-y-1 text-sm">
                      {kids.map((k) => (
                        <li key={k.slug}>
                          <Link href={serviceHref(k)} className="hover:text-copper">→ {k.name}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
            <a href="#bao-gia" className="flex flex-col justify-between bg-ink p-7 text-white transition-colors hover:bg-copper">
              <span className="font-mono text-xs tracking-[0.14em] text-copper-bright">RFQ</span>
              <p className="mt-3 text-xl font-semibold tracking-tight">Nhiều dịch vụ hoặc chưa rõ? Gửi file, MACV đề xuất phương án.</p>
              <span className="mt-4 text-sm font-medium">Gửi file ↓</span>
            </a>
          </div>
        </Container>
      </section>

      {/* Factory photos */}
      <section className="pb-14 md:pb-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Nhà xưởng</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Line đang chạy hàng loạt</h2>
            </div>
            <Link href={pages.about.href} className="text-sm font-medium text-copper hover:underline">Xem nhà máy →</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[photos.assembly, photos.molding, photos.meterTest, photos.warehouse].map((p) => (
              <PhotoFrame key={p.tag} p={p} sizes="(min-width: 1024px) 25vw, 50vw" className="aspect-[4/3]" />
            ))}
          </div>
        </Container>
      </section>

      {/* Process + why */}
      <section className="bg-board py-16 text-board-text md:py-24" style={boardGrid}>
        <Container>
          <p className="eyebrow !text-copper-bright">Quy trình</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Từ file thiết kế đến hàng giao</h2>
          <TraceFlow
            tone="dark"
            className="mt-10"
            stations={process.map((p) => ({ tag: p.step, title: p.title, text: <T v={p.text} /> }))}
          />
          <p className="eyebrow mt-20 !text-copper-bright">Vì sao chọn MACV</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whyMacv.map((w) => (
              <div key={w.title} className="bg-[oklch(0.14_0.008_170)] p-6">
                <span aria-hidden="true" className="block size-4 rounded-full border-[3px] border-copper-bright" />
                <h3 className="mt-4 font-semibold text-white">{w.title}</h3>
                <p className="mt-1 text-sm leading-relaxed"><T v={w.text} /></p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Applications */}
      <section className="py-10">
        <Container className="flex flex-wrap items-center gap-3">
          <Link href={`${pages.about.href}#linh-vuc`} className="eyebrow mr-3 hover:underline">Ứng dụng →</Link>
          {industries.map((i) => (
            <span key={i.name} className="flex items-center gap-2 bg-sand/60 py-2 pl-2 pr-4 text-sm"><ChipIcon className="size-6" />{i.name}</span>
          ))}
        </Container>
      </section>

      {/* RFQ form */}
      <section id="bao-gia" className="scroll-mt-28 bg-sand/50 py-14 md:py-20">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <RfqPanel eyebrow="Yêu cầu báo giá" />
          <RfqForm />
        </Container>
      </section>
    </>
  )
}
