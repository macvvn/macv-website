import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  products,
  getProductsByCategory,
  softgoodsSubcategories,
  hardgoodsSubcategories,
} from "@/lib/products"

export default function HomePage() {
  const softgoods = getProductsByCategory("softgoods")
  const hardgoods = getProductsByCategory("hardgoods")

  // 4 softgoods + 2 hardgoods for a balanced featured grid
  const featured = [...softgoods.slice(0, 4), ...hardgoods.slice(0, 2)]

  const tickerText =
    "SOFTGOODS · HARDGOODS · CUSTOM BRANDING · US & EU MARKETS · MOQ 50+ · 30-45 DAY LEAD TIME · "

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
      <section className="min-h-screen flex flex-col">
        {/* Main hero grid */}
        <div className="flex-1 grid lg:grid-cols-2 items-center px-6 md:px-12 lg:px-20 py-24 gap-16">

          {/* Left — Copy */}
          <div className="flex flex-col gap-8 max-w-xl">
            <span className="font-sans text-xs tracking-widest uppercase font-medium text-[#C4622D]">
              Premium Custom Merchandise
            </span>

            <h1 className="font-heading text-6xl lg:text-8xl font-light leading-tight text-foreground">
              Crafted for
              <br />
              <em className="italic">Your Brand</em>
            </h1>

            <p className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed max-w-md">
              From concept to delivery — custom softgoods and hardgoods for
              brands across the US&nbsp;&amp;&nbsp;EU.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                className="rounded-none bg-[#C4622D] text-white hover:bg-[#a84f24] px-8 py-6 text-sm tracking-wider uppercase font-sans"
              >
                <Link href="/products">Explore Products</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background px-8 py-6 text-sm tracking-wider uppercase font-sans"
              >
                <Link href="/about">About Us</Link>
              </Button>
            </div>
          </div>

          {/* Right — Decorative Merchandise SVG */}
          <div className="flex items-center justify-center lg:justify-end">
            <svg
              viewBox="0 0 400 500"
              width="400"
              height="500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-label="Merchandise illustration showing a t-shirt, tote bag, cap, and hoodie"
              className="opacity-80 max-w-full"
            >
              {/* ── T-SHIRT (top-left) ── */}
              <path d="M 80 120 L 60 80 L 95 65 Q 120 90 145 65 L 180 80 L 160 120 L 160 200 Q 160 210 150 210 L 90 210 Q 80 210 80 200 Z" />
              <path d="M 80 120 L 60 80 L 40 95 L 55 130 L 80 125 Z" />
              <path d="M 160 120 L 180 80 L 200 95 L 185 130 L 160 125 Z" />
              <path d="M 95 65 Q 120 78 145 65" />
              <rect x="107" y="140" width="26" height="18" strokeWidth="1" />
              <line x1="107" y1="140" x2="133" y2="158" strokeWidth="0.8" />
              <line x1="133" y1="140" x2="107" y2="158" strokeWidth="0.8" />

              {/* ── TOTE BAG (bottom-left) ── */}
              <rect x="55" y="280" width="130" height="150" />
              <path d="M 85 280 Q 85 250 100 245 Q 115 240 115 260 L 115 280" />
              <path d="M 125 280 Q 125 250 140 245 Q 155 240 155 260 L 155 280" />
              <line x1="55" y1="295" x2="185" y2="295" strokeWidth="1" />
              <line x1="70" y1="415" x2="170" y2="415" strokeWidth="0.8" />
              <rect x="85" y="330" width="70" height="8" strokeWidth="0.8" />
              <rect x="95" y="346" width="50" height="6" strokeWidth="0.8" />

              {/* ── CAP (top-right) ── */}
              <path d="M 230 160 Q 230 90 310 90 Q 390 90 390 160 L 390 170 L 230 170 Z" />
              <path d="M 230 168 Q 210 175 215 190 Q 218 200 235 198 L 390 170" />
              <line x1="310" y1="90" x2="310" y2="168" strokeWidth="0.8" />
              <line x1="270" y1="96" x2="265" y2="168" strokeWidth="0.8" />
              <line x1="350" y1="96" x2="355" y2="168" strokeWidth="0.8" />
              <line x1="230" y1="162" x2="390" y2="162" strokeWidth="0.8" />
              <circle cx="310" cy="130" r="16" strokeWidth="1" />
              <path d="M 302 130 L 307 124 L 313 132 L 318 126 L 323 130" strokeWidth="1" />
              <path d="M 370 168 L 378 175 L 385 175 L 385 180 L 370 180 L 370 168" strokeWidth="1" />

              {/* ── HOODIE (bottom-right) ── */}
              <path d="M 220 290 L 200 250 L 235 235 Q 250 260 270 235 Q 285 260 310 235 L 345 250 L 325 290 L 325 400 Q 325 410 315 410 L 235 410 Q 225 410 220 400 Z" />
              <path d="M 220 290 L 200 250 L 178 265 L 195 305 L 220 298 Z" />
              <path d="M 325 290 L 345 250 L 367 265 L 350 305 L 325 298 Z" />
              <path d="M 235 235 Q 230 210 245 200 Q 260 192 270 200" />
              <path d="M 270 200 Q 280 192 295 200 Q 310 210 310 235" />
              <path d="M 245 355 L 245 380 L 310 380 L 310 355 Q 278 345 245 355 Z" />
              <line x1="255" y1="200" x2="252" y2="225" strokeWidth="0.8" />
              <line x1="285" y1="200" x2="288" y2="225" strokeWidth="0.8" />
              <circle cx="252" cy="228" r="3" strokeWidth="0.8" />
              <circle cx="288" cy="228" r="3" strokeWidth="0.8" />

              {/* ── Decorative dots ── */}
              <circle cx="50" cy="250" r="2" strokeWidth="0.8" />
              <circle cx="200" cy="230" r="2" strokeWidth="0.8" />
              <circle cx="390" cy="280" r="2" strokeWidth="0.8" />
              <circle cx="40" cy="460" r="2" strokeWidth="0.8" />
            </svg>
          </div>
        </div>

        {/* Ticker / Marquee strip */}
        <div className="overflow-hidden bg-[#C4622D] text-white py-3" aria-hidden="true">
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
            {/* Background SVG */}
            <div className="absolute inset-0 flex items-center justify-end pr-8 opacity-15 pointer-events-none">
              <svg
                viewBox="0 0 300 300"
                width="300"
                height="300"
                fill="none"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M 60 100 L 45 65 L 75 52 Q 95 72 115 52 L 145 65 L 130 100 L 130 165 Q 130 172 122 172 L 68 172 Q 60 172 60 165 Z" />
                <path d="M 60 100 L 45 65 L 28 78 L 40 108 L 60 103 Z" />
                <path d="M 130 100 L 145 65 L 162 78 L 150 108 L 130 103 Z" />
                <path d="M 175 220 L 158 185 L 188 172 Q 200 190 210 172 Q 222 190 232 172 L 262 185 L 245 220 L 245 285 Q 245 292 237 292 L 183 292 Q 175 292 175 285 Z" />
                <path d="M 175 220 L 158 185 L 140 197 L 153 228 L 175 223 Z" />
                <path d="M 245 220 L 262 185 L 280 197 L 267 228 L 245 223 Z" />
                <path d="M 35 250 Q 35 215 80 215 Q 125 215 125 250 L 125 258 L 35 258 Z" />
                <path d="M 35 255 Q 18 260 20 272 Q 22 280 34 278 L 125 258" />
                <line x1="80" y1="215" x2="80" y2="256" strokeWidth="0.8" />
              </svg>
            </div>

            <div className="relative z-10">
              <p className="font-sans text-xs tracking-widest uppercase text-white/70 mb-4">
                Category 01
              </p>
              <h3 className="font-heading text-5xl font-light leading-tight mb-3">
                Softgoods
              </h3>
              <p className="font-sans text-sm text-white/80">
                {softgoods.length} products &middot; {softgoodsSubcategories.length} subcategories
              </p>
            </div>

            <div className="relative z-10 flex items-end justify-between">
              <p className="font-sans text-xs tracking-wider uppercase text-white/70 leading-relaxed max-w-xs">
                {softgoodsSubcategories.slice(0, 5).join(" · ")}
                {softgoodsSubcategories.length > 5 && " · …"}
              </p>
              <span className="text-3xl group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </div>
          </Link>

          {/* Hardgoods Card */}
          <Link
            href="/products?cat=hardgoods"
            className="group relative min-h-[400px] flex flex-col justify-between p-10 bg-[#1C1C1C] text-white overflow-hidden"
          >
            {/* Background SVG */}
            <div className="absolute inset-0 flex items-center justify-end pr-8 opacity-15 pointer-events-none">
              <svg
                viewBox="0 0 300 300"
                width="300"
                height="300"
                fill="none"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="30" y="180" width="120" height="90" rx="2" />
                <line x1="30" y1="200" x2="150" y2="200" strokeWidth="0.8" />
                <line x1="30" y1="220" x2="150" y2="220" strokeWidth="0.8" />
                <line x1="30" y1="240" x2="150" y2="240" strokeWidth="0.8" />
                <line x1="30" y1="260" x2="150" y2="260" strokeWidth="0.8" />
                <rect x="180" y="80" width="20" height="180" rx="2" />
                <path d="M 180 260 L 190 280 L 200 260 Z" />
                <rect x="180" y="80" width="20" height="20" />
                <line x1="185" y1="105" x2="185" y2="255" strokeWidth="0.8" />
                <rect x="40" y="60" width="80" height="100" rx="2" />
                <circle cx="80" cy="72" r="6" />
                <line x1="80" y1="50" x2="80" y2="66" strokeWidth="1" />
                <line x1="60" y1="100" x2="120" y2="100" strokeWidth="0.8" />
                <line x1="60" y1="115" x2="110" y2="115" strokeWidth="0.8" />
                <line x1="60" y1="130" x2="105" y2="130" strokeWidth="0.8" />
                <rect x="195" y="185" width="80" height="30" rx="1" />
                <line x1="215" y1="185" x2="215" y2="215" strokeWidth="0.8" />
                <line x1="235" y1="185" x2="235" y2="215" strokeWidth="0.8" />
                <line x1="255" y1="185" x2="255" y2="215" strokeWidth="0.8" />
              </svg>
            </div>

            <div className="relative z-10">
              <p className="font-sans text-xs tracking-widest uppercase text-white/70 mb-4">
                Category 02
              </p>
              <h3 className="font-heading text-5xl font-light leading-tight mb-3">
                Hardgoods
              </h3>
              <p className="font-sans text-sm text-white/80">
                {hardgoods.length} products &middot; {hardgoodsSubcategories.length} subcategories
              </p>
            </div>

            <div className="relative z-10 flex items-end justify-between">
              <p className="font-sans text-xs tracking-wider uppercase text-white/70 leading-relaxed max-w-xs">
                {hardgoodsSubcategories.join(" · ")}
              </p>
              <span className="text-3xl group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 3 — WHY CHOOSE US
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="px-6 md:px-12 lg:px-20 py-24 border-t border-border">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border">
          {[
            {
              num: "01",
              title: "Global Supply Chain",
              body: "Trusted manufacturing partners across Asia with rigorous quality control and full supply chain transparency from sampling to delivery.",
            },
            {
              num: "02",
              title: "MOQ from 50 Units",
              body: "Low minimum order quantities make custom branding accessible to emerging and established brands alike, without sacrificing unit quality.",
            },
            {
              num: "03",
              title: "30–45 Day Lead Time",
              body: "Streamlined production scheduling and dedicated account management keep your timelines on track from artwork approval to dispatch.",
            },
            {
              num: "04",
              title: "US & EU Compliant",
              body: "All products are tested and certified to meet applicable US (CPSC, ASTM) and EU (CE, REACH) regulatory requirements as standard.",
            },
          ].map((feature) => (
            <div key={feature.num} className="px-8 py-12 first:pl-0 last:pr-0">
              <p className="font-heading text-6xl font-light text-muted-foreground/25 mb-6 leading-none select-none">
                {feature.num}
              </p>
              <h3 className="font-heading text-xl font-light text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          SECTION 4 — FEATURED PRODUCTS
      ═══════════════════════════════════════════════════════════════════ */}
      <section className="px-6 md:px-12 lg:px-20 py-24 border-t border-border">
        <div className="flex items-end justify-between mb-16">
          <h2 className="font-heading text-4xl font-light text-foreground">
            Featured Products
          </h2>
          <Link
            href="/products"
            className="font-sans text-sm text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase underline-offset-4 hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group flex flex-col border border-border hover:border-foreground/40 transition-colors duration-300"
            >
              {/* Placeholder sketch area — rectangle with X */}
              <div className="relative aspect-[4/3] border-b border-border/50 bg-muted/30 overflow-hidden flex items-center justify-center">
                <svg
                  viewBox="0 0 200 150"
                  width="100%"
                  height="100%"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-foreground/20 absolute inset-0 w-full h-full"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <rect x="0.5" y="0.5" width="199" height="149" />
                  <line x1="0.5" y1="0.5" x2="199.5" y2="149.5" />
                  <line x1="199.5" y1="0.5" x2="0.5" y2="149.5" />
                </svg>
                <span
                  className={`relative z-10 font-heading text-lg font-light opacity-25 ${
                    product.category === "softgoods"
                      ? "text-[#C4622D]"
                      : "text-foreground"
                  }`}
                >
                  {product.name}
                </span>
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
                  MOQ {product.minOrderQty} &nbsp;&middot;&nbsp; {product.leadTime}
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
      <section className="bg-[#1C1C1C] text-white px-6 md:px-12 lg:px-20 py-32">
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
          <div className="flex flex-wrap gap-6 justify-center pt-4 font-sans text-xs tracking-widest uppercase text-white/30">
            <span>MOQ 50+</span>
            <span>&middot;</span>
            <span>30–45 Day Lead Time</span>
            <span>&middot;</span>
            <span>US &amp; EU Compliant</span>
            <span>&middot;</span>
            <span>{products.length} Products</span>
          </div>
        </div>
      </section>
    </>
  )
}
