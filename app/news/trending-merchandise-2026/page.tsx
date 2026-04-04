import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "5 Trending Merchandise Items for 2026 | MACV",
  description:
    "From custom drinkware to biodegradable packaging inserts, discover the top 5 merchandise categories generating the most demand from brands in 2026.",
  keywords: [
    "trending merchandise 2026",
    "custom drinkware OEM",
    "branded tote bags",
    "custom socks manufacturer",
    "biodegradable packaging inserts",
    "branded headwear supplier",
    "MACV merchandise trends",
  ],
  openGraph: {
    title: "5 Trending Merchandise Items for 2026",
    description:
      "From custom drinkware to biodegradable packaging inserts, discover the top 5 merchandise categories generating the most demand from brands in 2026.",
    type: "article",
    publishedTime: "2026-01-22T00:00:00Z",
    authors: ["MACV Team"],
  },
  alternates: {
    canonical: "/news/trending-merchandise-2026",
  },
}

export default function TrendingMerchandise2026Page() {
  return (
    <main className="bg-background text-foreground">
      <article>
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="px-6 pt-28 pb-12 md:px-16 lg:px-24 border-b border-border">
          <div className="mx-auto max-w-4xl">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 text-xs text-muted-foreground font-sans tracking-wider uppercase">
                <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li aria-hidden="true" className="text-border">›</li>
                <li><Link href="/news" className="hover:text-primary transition-colors">News</Link></li>
                <li aria-hidden="true" className="text-border">›</li>
                <li className="text-foreground">Trending Merchandise 2026</li>
              </ol>
            </nav>

            {/* Date */}
            <div className="flex items-center gap-4 mb-6">
              <time dateTime="2026-01-22" className="text-xs text-muted-foreground font-sans tracking-wider">
                January 22, 2026
              </time>
              <span className="text-xs text-muted-foreground font-sans">·</span>
              <span className="text-xs text-muted-foreground font-sans">6 min read</span>
            </div>

            {/* H1 */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-foreground mb-6">
              5 Trending Merchandise Items for{" "}
              <em className="italic">2026</em>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl font-sans">
              From custom drinkware to biodegradable packaging inserts, these are the product categories
              generating the most demand from brands in our portfolio — and why they matter for your next campaign.
            </p>
          </div>
        </section>

        {/* ── Featured SVG Illustration ─────────────────────────────────── */}
        <section className="px-6 py-12 md:px-16 lg:px-24 bg-muted/20 border-b border-border" aria-hidden="true">
          <div className="mx-auto max-w-4xl flex justify-center">
            <svg viewBox="0 0 800 280" width="100%" className="max-w-3xl opacity-70" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              {/* Tumbler / Drinkware */}
              <g strokeWidth="1.5" className="text-foreground">
                <path d="M 75 60 L 65 200 L 115 200 L 105 60 Z" />
                <line x1="70" y1="85" x2="110" y2="85" strokeWidth="0.8" />
                <ellipse cx="90" cy="60" rx="15" ry="5" />
                <ellipse cx="90" cy="200" rx="25" ry="7" />
                <path d="M 72 100 Q 62 130 72 160" strokeWidth="1" strokeDasharray="3 3" />
                <text x="78" y="145" fontSize="9" fontFamily="serif" fill="currentColor" stroke="none">M</text>
              </g>

              {/* Tote bag */}
              <g strokeWidth="1.5" className="text-foreground">
                <rect x="220" y="95" width="120" height="110" rx="2" />
                <path d="M 245 95 Q 245 70 280 70 Q 315 70 315 95" />
                <line x1="220" y1="130" x2="340" y2="130" strokeWidth="0.8" />
                <text x="255" y="162" fontSize="11" fontFamily="serif" fill="currentColor" stroke="none" className="text-muted-foreground">BRAND</text>
              </g>

              {/* Cap / Headwear */}
              <g strokeWidth="1.5" className="text-foreground">
                <path d="M 420 115 Q 420 75 480 75 Q 540 75 540 115" />
                <rect x="410" y="115" width="140" height="14" rx="7" />
                <path d="M 480 75 L 480 60 L 490 60" strokeWidth="1" />
                <line x1="420" y1="115" x2="540" y2="115" strokeWidth="0.8" />
                <path d="M 440 115 Q 480 103 520 115" strokeWidth="0.8" strokeDasharray="3 3" />
              </g>

              {/* Socks */}
              <g strokeWidth="1.5" className="text-foreground">
                <path d="M 615 60 L 615 155 Q 615 170 625 178 L 660 190 Q 670 193 670 183 L 670 170 L 645 162 L 645 60 Z" />
                <line x1="615" y1="85" x2="645" y2="85" strokeWidth="0.8" />
                <path d="M 618 95 L 642 95" strokeWidth="0.6" strokeDasharray="2 2" />
                <path d="M 618 103 L 642 103" strokeWidth="0.6" strokeDasharray="2 2" />
                <path d="M 618 111 L 642 111" strokeWidth="0.6" strokeDasharray="2 2" />
              </g>

              {/* Leaf accents */}
              <g strokeWidth="1" className="text-primary">
                <path d="M 158 230 Q 168 210 188 216 Q 183 236 158 230 Z" />
                <path d="M 162 230 L 180 218" strokeDasharray="2 2" />
                <path d="M 375 240 Q 388 218 408 224 Q 401 245 375 240 Z" />
                <path d="M 379 240 L 399 226" strokeDasharray="2 2" />
                <path d="M 570 232 Q 582 212 602 218 Q 596 238 570 232 Z" />
                <path d="M 574 232 L 594 220" strokeDasharray="2 2" />
              </g>

              {/* Ground line */}
              <line x1="40" y1="220" x2="760" y2="220" strokeWidth="0.5" className="text-border" />
            </svg>
          </div>
        </section>

        {/* ── Article Body ──────────────────────────────────────────────── */}
        <section className="px-6 py-16 md:px-16 lg:px-24">
          <div className="mx-auto max-w-4xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-16 items-start">

              {/* Main content */}
              <div className="flex flex-col gap-10 font-sans text-base leading-relaxed text-foreground">

                {/* Intro */}
                <div>
                  <p className="text-muted-foreground leading-relaxed">
                    The branded merchandise landscape is shifting fast. Brands that once defaulted to pens and tote bags
                    are now demanding products that reflect their values — sustainability, quality, and genuine usefulness.
                    Based on what we are seeing across our US and EU client portfolio, here are the five categories
                    commanding the most attention heading into 2026.
                  </p>
                </div>

                {/* Item 1 */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-heading text-4xl font-light text-primary/30 leading-none select-none">01</span>
                    <h2 className="font-heading text-3xl font-light text-foreground">Custom Drinkware</h2>
                  </div>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Insulated tumblers and reusable bottles remain the single most requested item across every brand
                    category we serve — from tech startups to hospitality groups. The shift away from single-use plastic
                    is no longer a trend; it is a baseline expectation from consumers in both the US and EU.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    What is new in 2026 is the level of customisation brands are asking for. Full-wrap printed designs,
                    custom lid colours, and even branded silicone boot sleeves are now standard requests. Our drinkware
                    line supports full OEM production runs with a minimum order of 100 units, available in 350ml, 500ml,
                    and 750ml formats.
                  </p>
                  <div className="border-l-4 border-primary pl-5 py-1">
                    <p className="text-sm font-medium text-foreground mb-1">Why it works:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      High daily visibility, long product life, and strong association with premium brand values.
                      Drinkware sits on desks, goes to the gym, and travels on commutes — consistent brand impressions throughout the day.
                    </p>
                  </div>
                </div>

                {/* Item 2 */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-heading text-4xl font-light text-primary/30 leading-none select-none">02</span>
                    <h2 className="font-heading text-3xl font-light text-foreground">Eco-Friendly Tote Bags</h2>
                  </div>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Tote bags have never gone out of style, but the materials conversation has evolved significantly.
                    Organic cotton canvas, recycled PET fabric, and jute-blend construction are the three most requested
                    material options this year. EU brands in particular are facing consumer pressure to align packaging
                    and promotional products with their sustainability messaging.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We are seeing strong demand for structured tote designs — bags with internal pockets, zip closures,
                    and reinforced gussets — rather than the flat, simple designs that dominated previous years. These
                    functional upgrades increase perceived value and reduce the likelihood of the bag ending up unused
                    in a drawer.
                  </p>
                  <div className="border-l-4 border-primary pl-5 py-1">
                    <p className="text-sm font-medium text-foreground mb-1">Key specification:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      GOTS-certified organic cotton is available across our standard tote range. All bags are
                      REACH-compliant for EU distribution and CPSC-compliant for US retail channels.
                    </p>
                  </div>
                </div>

                {/* Highlight callout */}
                <blockquote className="border-l-4 border-primary pl-6 py-2">
                  <p className="font-heading text-2xl font-light italic text-foreground leading-snug">
                    "The brands getting the most out of merchandise in 2026 are the ones treating it as a brand experience — not just a giveaway."
                  </p>
                  <footer className="mt-3 text-xs text-muted-foreground uppercase tracking-wider">— MACV Product Team</footer>
                </blockquote>

                {/* Item 3 */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-heading text-4xl font-light text-primary/30 leading-none select-none">03</span>
                    <h2 className="font-heading text-3xl font-light text-foreground">Branded Headwear</h2>
                  </div>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Caps and beanies are holding strong across both casual lifestyle brands and corporate gifting
                    programmes. The versatility of headwear — suitable for events, retail, employee kits, and influencer
                    seeding — makes it one of the most cost-effective categories in branded merchandise.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    In 2026, structured 5-panel and 6-panel caps with tonal embroidery are particularly popular among
                    fashion-forward brands. For colder-climate EU markets, ribbed knit beanies with woven label detailing
                    are seeing increased reorder rates from clients in Scandinavia and the DACH region.
                  </p>
                  <div className="border-l-4 border-primary pl-5 py-1">
                    <p className="text-sm font-medium text-foreground mb-1">Lead time:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Standard headwear programmes run on a 30–45 day production timeline from artwork approval.
                      Rush programmes are available subject to factory capacity.
                    </p>
                  </div>
                </div>

                {/* Item 4 */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-heading text-4xl font-light text-primary/30 leading-none select-none">04</span>
                    <h2 className="font-heading text-3xl font-light text-foreground">Custom Socks</h2>
                  </div>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Custom socks have quietly become one of the highest-engagement branded merchandise items available.
                    They are affordable, universally sized, easy to ship, and — when well designed — genuinely worn
                    rather than stored. Brands using socks as event giveaways consistently report strong social media
                    sharing and positive recipient feedback.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Full-knit jacquard construction allows for highly detailed all-over patterns, making socks an
                    excellent canvas for brand storytelling. Our 2026 sock programme includes mid-calf, ankle, and
                    no-show options, with cotton, cotton-polyester, and performance-blend yarn choices available.
                  </p>
                  <div className="border-l-4 border-primary pl-5 py-1">
                    <p className="text-sm font-medium text-foreground mb-1">Minimum order:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Custom jacquard socks are available from low MOQs, making them accessible for campaign-scale
                      orders as well as large volume programmes.
                    </p>
                  </div>
                </div>

                {/* Item 5 */}
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-heading text-4xl font-light text-primary/30 leading-none select-none">05</span>
                    <h2 className="font-heading text-3xl font-light text-foreground">Biodegradable Packaging Inserts</h2>
                  </div>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    This is the category that surprises most clients when we mention it — but packaging inserts and
                    presentation materials are increasingly part of the branded merchandise conversation. As brands
                    invest more in unboxing experiences, the packaging itself needs to align with sustainability commitments.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Seed paper thank-you cards, compostable tissue wrapping, and FSC-certified kraft boxes are now
                    requested alongside the core merchandise items in many of our client programmes. The EU's new
                    packaging regulations coming into effect in 2026 are accelerating this shift, particularly for
                    brands selling into French, German, and Dutch markets.
                  </p>
                  <div className="border-l-4 border-primary pl-5 py-1">
                    <p className="text-sm font-medium text-foreground mb-1">Regulatory note:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      All packaging materials we supply are compliant with EU Packaging and Packaging Waste Regulation
                      (PPWR) requirements. Documentation is provided as standard for EU distribution.
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-muted/30 border border-border p-8 flex flex-col gap-4">
                  <h3 className="font-heading text-2xl font-light text-foreground">
                    Ready to Add These to Your Programme?
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    All five categories are available through MACV on an OEM or ODM basis, with low minimum order
                    quantities and full compliance documentation for both US and EU markets. Whether you are building
                    a full seasonal gifting range or sourcing a single hero product, our team can support you from
                    brief to delivery. We respond within 24 hours on business days.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-xs tracking-widest uppercase font-sans font-medium hover:bg-primary/90 transition-colors"
                    >
                      Get a Quote
                    </Link>
                    <Link
                      href="/products"
                      className="inline-flex items-center gap-2 border border-foreground text-foreground px-6 py-3 text-xs tracking-widest uppercase font-sans font-medium hover:bg-foreground hover:text-background transition-colors"
                    >
                      View Products
                    </Link>
                  </div>
                </div>

              </div>

              {/* Sidebar */}
              <aside className="flex flex-col gap-6 lg:sticky lg:top-28">

                {/* Quick links */}
                <div className="border border-border p-5 flex flex-col gap-3">
                  <h3 className="text-xs uppercase tracking-widest font-sans font-medium text-foreground">In This Article</h3>
                  <nav className="flex flex-col gap-2">
                    {[
                      "Custom Drinkware",
                      "Eco-Friendly Tote Bags",
                      "Branded Headwear",
                      "Custom Socks",
                      "Biodegradable Packaging Inserts",
                    ].map((item, i) => (
                      <p key={i} className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-primary/40 rounded-full" />
                        {item}
                      </p>
                    ))}
                  </nav>
                </div>

                {/* Contact CTA */}
                <div className="bg-primary p-5 flex flex-col gap-3">
                  <p className="font-heading text-xl font-light text-primary-foreground leading-snug">
                    Interested in any of these trending items?
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center bg-primary-foreground text-primary px-4 py-2.5 text-xs tracking-widest uppercase font-sans font-medium hover:bg-primary-foreground/90 transition-colors"
                  >
                    Contact Us →
                  </Link>
                </div>

              </aside>
            </div>
          </div>
        </section>

        {/* ── Related Articles ──────────────────────────────────────────── */}
        <section className="px-6 py-16 md:px-16 lg:px-24 border-t border-border bg-muted/20">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-heading text-2xl font-light text-foreground mb-2">Related Articles</h2>
            <div className="h-px w-8 bg-primary mb-8" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  date: "Feb 10, 2026",
                  category: "Compliance",
                  title: "EU Textile Regulations 2026: What Brands Need to Know",
                  slug: "/news/eu-textile-regulations-2026",
                },
                {
                  date: "Nov 20, 2024",
                  category: "Sustainability",
                  title: "Bamboo Products: The Eco Alternative Your Brand Needs",
                  slug: "/news/bamboo-products-eco-alternative",
                },
              ].map((article) => (
                <Link
                  key={article.slug}
                  href={article.slug}
                  className="group flex flex-col gap-3 border border-border p-5 hover:border-foreground/40 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 tracking-wider uppercase">{article.category}</span>
                    <time className="text-xs text-muted-foreground">{article.date}</time>
                  </div>
                  <h3 className="font-heading text-lg font-light text-foreground group-hover:text-primary transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <span className="text-xs text-primary tracking-wider uppercase font-sans">Read More →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </article>

      {/* JSON-LD structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "5 Trending Merchandise Items for 2026",
            "description": "From custom drinkware to biodegradable packaging inserts, discover the top 5 merchandise categories generating the most demand from brands in 2026.",
            "datePublished": "2026-01-22",
            "dateModified": "2026-01-22",
            "author": {
              "@type": "Organization",
              "name": "MACV Trading Service Import Export Company Limited",
              "url": "https://macv.com",
            },
            "publisher": {
              "@type": "Organization",
              "name": "MACV",
              "logo": {
                "@type": "ImageObject",
                "url": "https://macv.com/macv-logo-removebg.png",
              },
            },
            "keywords": "trending merchandise 2026, custom drinkware, branded tote bags, custom socks, branded headwear, biodegradable packaging",
            "articleSection": "Trends",
            "inLanguage": "en-US",
          }),
        }}
      />
    </main>
  )
}
