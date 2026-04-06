import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { ProductSketch } from "@/components/product-sketch"
import {
  products,
  getProductsByCategory,
} from "@/lib/products"

export const metadata: Metadata = {
  title: "MACV | Custom Merchandise OEM & ODM",
  description: "MACV produces custom soft goods and hard goods for brands across the US & EU. Low MOQ, 30–45 day lead time, full sampling before production.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "MACV | Custom Merchandise OEM & ODM",
    description: "MACV produces custom soft goods and hard goods for brands across the US & EU. Low MOQ, 30–45 day lead time, full sampling before production.",
    url: "/",
    type: "website",
  },
}

export default function HomePage() {
  const softgoods = getProductsByCategory("softgoods")
  const hardgoods = getProductsByCategory("hardgoods")
  const sublimation = products.find((p) => p.slug === "sublimation-products")

  // 3 softgoods + sublimation + 2 hardgoods = 6 featured products
  const featured = [
    ...softgoods.filter((p) => p.slug !== "outerwear").slice(0, 3),
    ...(sublimation ? [sublimation] : []),
    ...hardgoods.slice(0, 2),
  ]

  const tickerText =
    "SOFTGOODS · HARDGOODS · CUSTOM BRANDING · US & EU MARKETS · LOW MOQ · 30-45 DAY LEAD TIME · "

  return (
    <>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 20s linear infinite;
        }
      `}</style>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 1 — HERO
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="flex flex-col">
        {/* Main hero grid */}
        <div className="grid lg:grid-cols-[1fr_1fr] lg:min-h-[75vh] items-stretch overflow-hidden">

          {/* Left — Copy */}
          <div className="flex flex-col justify-center gap-6 px-6 md:px-12 lg:px-20 pt-28 pb-8 lg:pb-24">
            <span className="font-sans text-xs tracking-widest uppercase font-medium text-[#C4622D]">
              Custom Merchandise OEM &amp; ODM
            </span>

            <h1 className="font-heading text-6xl lg:text-8xl font-light leading-tight text-foreground">
              Crafted for
              <br />
              <em className="italic">Your Brand</em>
            </h1>

            <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
              From concept to delivery — custom soft goods and hard goods for
              brands across the US&nbsp;&amp;&nbsp;EU.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                className="rounded-none bg-[#C4622D] text-white hover:bg-[#a84f24] px-8 py-6 text-sm tracking-wider uppercase font-sans"
              >
                <Link href="/products">Explore Products</Link>
              </Button>
            </div>
          </div>

          {/* Right — Hero Image (mobile: below text, desktop: right column) */}
          <div className="w-full aspect-[4/3] relative lg:hidden">
            <Image
              src="/macvvietnam-merchandising.png"
              alt="MACV custom merchandise — t-shirt, tote bag, cap, and hoodie"
              fill
              className="object-contain object-center"
              priority
            />
          </div>
          <div className="relative hidden lg:block pt-28">
            <Image
              src="/macvvietnam-merchandising.png"
              alt="MACV custom merchandise — t-shirt, tote bag, cap, and hoodie"
              fill
              className="object-contain object-center"
              priority
            />
          </div>
        </div>

        {/* Ticker / Marquee strip */}
        <div className="overflow-hidden bg-[#C4622D] text-white py-5" aria-hidden="true">
          <div className="marquee-track">
            {[tickerText, tickerText, tickerText, tickerText, tickerText, tickerText].map((text, i) => (
              <span
                key={i}
                className="font-sans text-xs tracking-widest uppercase whitespace-nowrap"
              >
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 2 — CATEGORIES
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="px-6 md:px-12 lg:px-20 py-24">
        <h2 className="font-heading text-4xl font-light text-center mb-16 text-foreground">
          What We Make
        </h2>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* Softgoods Card */}
          <Link
            href="/products?cat=softgoods"
            className="group relative min-h-[400px] flex flex-col justify-between p-10 bg-[#C4622D] text-white overflow-hidden"
          >
            {/* Background Image */}
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="/softgoods-merchandise.png"
                alt=""
                fill
                className="object-cover object-center opacity-20"
                aria-hidden="true"
              />
            </div>

            <div className="relative z-10">
              <h3 className="font-heading text-5xl font-light leading-tight mb-3">
                Soft goods
              </h3>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-6">
              <p className="font-sans text-sm text-white/80 leading-relaxed max-w-xs">
                Apparel, bags, headwear, and accessories — fully customised with your branding and available in sustainable materials.
              </p>
              <span className="text-3xl shrink-0 group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </div>
          </Link>

          {/* Hardgoods Card */}
          <Link
            href="/products?cat=hardgoods"
            className="group relative min-h-[400px] flex flex-col justify-between p-10 bg-[#1C1C1C] text-white overflow-hidden"
          >
            {/* Background Image */}
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="/hardgoods-merchandise.png"
                alt=""
                fill
                className="object-cover object-center opacity-20"
                aria-hidden="true"
              />
            </div>

            <div className="relative z-10">
              <h3 className="font-heading text-5xl font-light leading-tight mb-3">
                Hard goods
              </h3>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-6">
              <p className="font-sans text-sm text-white/80 leading-relaxed max-w-xs">
                Wooden décor, bamboo items, stationery, and more — quality hard goods built to carry your brand.
              </p>
              <span className="text-3xl shrink-0 group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 3 — WHY CHOOSE US
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#1C1C1C] text-white px-6 md:px-12 lg:px-20 py-24">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
          <div>
            <span className="font-sans text-xs tracking-widest uppercase text-white/40 mb-3 block">
              Why MACV
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-light leading-tight">
              Built for Brands That{" "}
              <em className="italic text-[#C4622D]">Move Fast</em>
            </h2>
          </div>
          <p className="font-sans text-sm text-white/50 max-w-xs leading-relaxed">
            From brief to delivery — everything your brand needs to launch merchandise at scale.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
          {[
            {
              stat: "Asia",
              statSub: "Manufacturing",
              title: "Global Supply Chain",
              body: "Trusted manufacturing partners across Asia with rigorous quality control and full supply chain transparency from sampling to delivery.",
            },
            {
              stat: "Low",
              statSub: "MOQ",
              title: "Low MOQ",
              body: "Flexible minimum order quantities tailored to your product type, making custom branding accessible to both emerging and established brands.",
            },
            {
              stat: "30–45",
              statSub: "Day Lead Time",
              title: "Fast Turnaround",
              body: "Streamlined production scheduling and dedicated account management keep your timelines on track from artwork approval to dispatch.",
            },
            {
              stat: "US & EU",
              statSub: "Certified",
              title: "Fully Compliant",
              body: "All products are tested and certified to meet applicable US (CPSC, ASTM) and EU (CE, REACH) regulatory requirements as standard.",
            },
          ].map((feature) => (
            <div key={feature.title} className="bg-[#1C1C1C] p-8 flex flex-col gap-6 group hover:bg-[#242424] transition-colors">
              {/* Stat */}
              <div>
                <p className="font-heading text-4xl font-light text-white leading-none">
                  {feature.stat}
                </p>
                <p className="font-sans text-xs tracking-widest uppercase text-white/40 mt-1">
                  {feature.statSub}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-white/10 group-hover:bg-[#C4622D]/40 transition-colors" />

              {/* Text */}
              <div>
                <h3 className="font-heading text-lg font-light text-white mb-2">
                  {feature.title}
                </h3>
                <p className="font-sans text-sm text-white/50 leading-relaxed">
                  {feature.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 4 — FEATURED PRODUCTS
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="px-6 md:px-12 lg:px-20 py-24 border-t border-border overflow-hidden">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-16">
          <h2 className="font-heading text-4xl font-light text-foreground">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase underline-offset-4 hover:underline shrink-0"
          >
            View All →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.category}/${product.slug}`}
              className="group flex flex-col border border-border hover:border-foreground/40 transition-colors duration-300"
            >
              {/* Product thumbnail */}
              <div className="relative aspect-square border-b border-border/50 bg-background overflow-hidden">
                {product.image ? (
                  <>
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={400}
                      height={400}
                      className={`w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
                        product.images && product.images.length > 1
                          ? "opacity-100 group-hover:opacity-0"
                          : ""
                      }`}
                    />
                    {product.images && product.images[1] && (
                      <Image
                        src={product.images[1]}
                        alt={`${product.name} alternate`}
                        width={400}
                        height={400}
                        className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-in-out"
                      />
                    )}
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-8 text-foreground/50 group-hover:text-foreground/70 transition-colors">
                    <ProductSketch subcategory={product.subcategory} slug={product.slug} />
                  </div>
                )}
              </div>

              {/* Card body */}
              <div className="flex flex-col gap-3 p-5 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-heading text-xl font-light text-foreground leading-tight">
                    {product.name}
                  </h3>
                  <span
                    className={`shrink-0 font-sans text-[10px] tracking-widest uppercase px-2 py-1 ${
                      product.category === "softgoods"
                        ? "bg-[#C4622D]/10 text-[#C4622D]"
                        : "bg-foreground/10 text-foreground"
                    }`}
                  >
                    {product.category}
                  </span>
                </div>

                <p className="font-sans text-xs text-muted-foreground">
                  Low MOQ &nbsp;&middot;&nbsp; {product.leadTime}
                </p>

                <div className="mt-auto pt-2">
                  <span className="font-sans text-sm text-[#C4622D] group-hover:underline underline-offset-4 tracking-wide">
                    Request Quote →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 5 — CTA BANNER
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="bg-[#1C1C1C] text-white px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-8">
          <span className="font-sans text-xs tracking-widest uppercase text-white/50">
            Get Started
          </span>

          <h2 className="font-heading text-5xl md:text-7xl font-light leading-tight">
            Ready to{" "}
            <em className="italic text-[#C4622D]">Create?</em>
          </h2>

          <p className="font-sans text-base md:text-lg text-white/60 leading-relaxed max-w-lg">
            Tell us about your project and we&rsquo;ll provide a tailored quote
            — including sampling, production, and logistics costs for
            US&nbsp;&amp;&nbsp;EU delivery.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              asChild
              className="rounded-none bg-[#C4622D] text-white hover:bg-[#a84f24] px-10 py-6 text-sm tracking-wider uppercase font-sans"
            >
              <Link href="/contact">Get a Custom Quote</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-none border-white/30 text-white hover:bg-white/10 hover:border-white px-10 py-6 text-sm tracking-wider uppercase font-sans bg-transparent"
            >
              <Link href="/products">Browse Products</Link>
            </Button>
          </div>

          {/* Trust strip */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-x-6 gap-y-3 justify-center pt-4 font-sans text-xs tracking-widest uppercase text-white/30">
            <span className="text-center">Low MOQ</span>
            <span className="text-center">30–45 Day Lead Time</span>
            <span className="text-center">US &amp; EU Compliant</span>
            <span className="text-center">{products.length} Products</span>
          </div>
        </div>
      </section>
    </>
  )
}
