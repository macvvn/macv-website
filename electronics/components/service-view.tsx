import Link from "next/link"
import RfqForm from "@/components/rfq-form"
import RfqPanel from "@/components/rfq-panel"
import { T } from "@/components/confirm"
import SpecChip from "@/components/spec-chip"
import { TraceFlow } from "@/components/board"
import { Container } from "@/components/ui"
import PhotoFrame from "@/components/photo"
import { photos, type Photo } from "@/lib/photos"
import { childServices, process, serviceHref, services, topServices, type Service, type Txt } from "@/lib/content"
import { details } from "@/lib/service-details"
import { site, siteUrl } from "@/lib/site"

const txt = (v: Txt) => (typeof v === "string" ? v : v.c)

// Only services the photos actually show. Stencil, design and BOM sourcing
// have no matching factory photo, so they get none rather than a misleading one.
const pcbaPhotos = [photos.smt, photos.pcba, photos.meterTest]
const servicePhotos: Record<string, Photo[]> = {
  "gia-cong-smt-pcba": pcbaPhotos,
  "pcba-tron-goi": pcbaPhotos,
  "pcba-khach-cap-linh-kien": pcbaPhotos,
  "box-build-lap-rap-hoan-thien": [photos.molding, photos.housings, photos.assembly, photos.laser],
}

export default function ServiceView({ s }: { s: Service }) {
  const d = details[s.slug]
  const parent = s.parent ? services.find((x) => x.slug === s.parent) : undefined
  const kids = childServices(s.slug)
  const related = [
    ...(parent ? childServices(parent.slug).filter((x) => x.slug !== s.slug) : []),
    ...(parent ? [parent] : []),
    ...topServices.filter((x) => x.slug !== s.slug && x.slug !== parent?.slug),
  ]
  const url = `${siteUrl}${serviceHref(s)}`
  const shots = servicePhotos[s.slug] ?? []

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.name,
      description: s.short,
      url,
      areaServed: "VN",
      provider: { "@type": "Organization", name: site.name, url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: siteUrl },
        ...(parent ? [{ "@type": "ListItem", position: 2, name: parent.name, item: `${siteUrl}${serviceHref(parent)}` }] : []),
        { "@type": "ListItem", position: parent ? 3 : 2, name: s.name, item: url },
      ],
    },
    ...(d?.faq.length
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: txt(f.a) } })),
        }]
      : []),
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: what + key specs + CTA */}
      <section className="bg-sand/60">
        <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <nav className="font-mono text-xs text-ink-soft" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-copper">Trang chủ</Link>
              {parent && (
                <>
                  {" / "}
                  <Link href={serviceHref(parent)} className="hover:text-copper">{parent.name}</Link>
                </>
              )}
              {" / "}
              <span>{s.name}</span>
            </nav>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance md:text-5xl">{s.name}</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">{s.short} {s.intro}</p>
            <a
              href="#bao-gia"
              className="mt-7 inline-flex bg-copper px-6 py-3.5 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-ink"
            >
              Gửi file báo giá ↓
            </a>
          </div>
          <SpecChip code={s.code} specs={s.specs} />
        </Container>
      </section>

      {/* Sub-services */}
      {kids.length > 0 && (
        <section className="pt-12 md:pt-16">
          <Container>
            <div className="grid gap-4 md:grid-cols-2">
              {kids.map((k) => (
                <Link key={k.slug} href={serviceHref(k)} className="group bg-sand/50 p-6 transition-colors hover:bg-sand">
                  <span className="font-mono text-xs tracking-[0.14em] text-copper">{k.code}</span>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight">{k.name} <span className="text-copper">→</span></h2>
                  <p className="mt-2 text-ink-soft">{k.short}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Scope + what to send */}
      <section className="py-12 md:py-16">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="eyebrow">Bao gồm</h2>
            <ul className="mt-4 space-y-2.5">
              {s.includes.map((it, i) => (
                <li key={i} className="flex gap-3"><span className="text-copper" aria-hidden="true">–</span><span><T v={it} /></span></li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-ink-soft">Phù hợp: {s.fit}</p>
          </div>
          {d && (
            <div>
              <h2 className="eyebrow">Gửi gì để báo giá</h2>
              <ul className="mt-4 space-y-2.5">
                {d.send.map((it, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="text-copper" aria-hidden="true">✓</span>
                    <span><T v={it} /></span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </section>

      {/* Factory photos */}
      {shots.length > 0 && (
        <section className="pb-12 md:pb-16">
          <Container>
            <p className="eyebrow">Tại xưởng</p>
            <div className={`mt-6 grid grid-cols-2 gap-4 ${shots.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {shots.map((p, i) => (
                <PhotoFrame
                  key={p.tag}
                  p={p}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className={`aspect-[4/3] ${shots.length === 3 && i === 0 ? "col-span-2 lg:col-span-1" : ""}`}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Process strip */}
      <section className="bg-sand/50 py-12 md:py-16">
        <Container>
          <p className="eyebrow">Quy trình</p>
          <TraceFlow
            className="mt-8"
            stations={process.map((p) => ({ tag: p.step, title: p.title, text: <T v={p.text} /> }))}
          />
        </Container>
      </section>

      {/* FAQ */}
      {d?.faq.length ? (
        <section className="py-14 md:py-20">
          <Container className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-10">
            <div>
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Câu hỏi thường gặp</h2>
            </div>
            <dl className="space-y-6">
              {d.faq.map((f, i) => (
                <div key={f.q} className="grid gap-2 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8">
                  <dt className="flex gap-3 font-semibold">
                    <span className="pt-0.5 font-mono text-sm text-copper">{String(i + 1).padStart(2, "0")}</span>
                    {f.q}
                  </dt>
                  <dd className="leading-relaxed text-ink-soft sm:pt-0"><T v={f.a} /></dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      ) : null}

      {/* RFQ form */}
      <section id="bao-gia" className="scroll-mt-28 bg-sand/50 py-14 md:py-20">
        <Container className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
          <RfqPanel eyebrow={`Báo giá · ${s.name}`} />
          <RfqForm defaultService={s.slug} />
        </Container>
      </section>

      {/* Related */}
      <section className="py-10">
        <Container className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <span className="eyebrow">Dịch vụ khác</span>
          {related.map((o) => (
            <Link key={o.slug} href={serviceHref(o)} className="hover:text-copper">{o.name}</Link>
          ))}
        </Container>
      </section>
    </>
  )
}
