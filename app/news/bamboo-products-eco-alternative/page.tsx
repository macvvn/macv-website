import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Bamboo Products: The Eco Alternative Your Brand Needs | MACV",
  description:
    "Bamboo drinkware, stationery, and packaging are fast becoming the go-to choice for brands with sustainability commitments. Explore the options, certifications, and cost considerations.",
  keywords: [
    "bamboo branded merchandise",
    "eco-friendly bamboo products OEM",
    "sustainable bamboo drinkware",
    "bamboo stationery custom",
    "bamboo packaging supplier",
    "MACV eco merchandise",
  ],
  openGraph: {
    title: "Bamboo Products: The Eco Alternative Your Brand Needs",
    description:
      "Bamboo drinkware, stationery, and packaging are fast becoming the go-to choice for brands with sustainability commitments. Explore the options, certifications, and cost considerations.",
    type: "article",
    publishedTime: "2024-11-20T00:00:00Z",
    authors: ["MACV Team"],
  },
  alternates: {
    canonical: "/news/bamboo-products-eco-alternative",
  },
}

export default function BambooProductsPage() {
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
                <li className="text-foreground">Bamboo Products</li>
              </ol>
            </nav>

            {/* Date */}
            <div className="flex items-center gap-4 mb-6">
              <time dateTime="2024-11-20" className="text-xs text-muted-foreground font-sans tracking-wider">
                November 20, 2024
              </time>
              <span className="text-xs text-muted-foreground font-sans">·</span>
              <span className="text-xs text-muted-foreground font-sans">6 min read</span>
            </div>

            {/* H1 */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-foreground mb-6">
              Bamboo Products: The{" "}
              <em className="italic">Eco Alternative</em> Your Brand Needs
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl font-sans">
              Bamboo drinkware, stationery, and packaging are fast becoming the go-to choice for brands
              with sustainability commitments. Here is what makes bamboo stand out, what is available,
              and what to consider before making it part of your merchandise programme.
            </p>
          </div>
        </section>

        {/* ── Featured SVG Illustration ─────────────────────────────────── */}
        <section className="px-6 py-12 md:px-16 lg:px-24 bg-muted/20 border-b border-border" aria-hidden="true">
          <div className="mx-auto max-w-4xl flex justify-center">
            <svg viewBox="0 0 800 260" width="100%" className="max-w-3xl opacity-70" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              {/* Bamboo stalks left */}
              <g strokeWidth="1.5" className="text-primary">
                <line x1="60" y1="220" x2="60" y2="40" />
                <line x1="75" y1="220" x2="75" y2="55" />
                <line x1="90" y1="220" x2="90" y2="45" />
                {[80,120,160,200].map(y => <line key={y} x1="55" y1={y} x2="95" y2={y} strokeWidth="0.8" strokeOpacity="0.5" />)}
                {/* leaves */}
                <path d="M75 80 Q95 65 105 75 Q90 88 75 80 Z" strokeOpacity="0.6" />
                <path d="M60 120 Q40 108 35 118 Q48 128 60 120 Z" strokeOpacity="0.6" />
                <path d="M90 150 Q110 138 118 148 Q104 160 90 150 Z" strokeOpacity="0.6" />
              </g>

              {/* Tumbler / cup */}
              <g strokeWidth="1.5" className="text-foreground">
                <path d="M 190 60 L 180 200 L 240 200 L 230 60 Z" />
                <ellipse cx="210" cy="60" rx="20" ry="6" />
                <ellipse cx="210" cy="200" rx="30" ry="8" />
                <line x1="184" y1="90" x2="236" y2="90" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="182" y1="120" x2="238" y2="120" strokeWidth="0.8" strokeOpacity="0.4" />
                <text x="196" y="160" fontSize="10" fontFamily="serif" fill="currentColor" stroke="none" opacity="0.5">BRAND</text>
              </g>

              {/* Pen / stationery */}
              <g strokeWidth="1.5" className="text-foreground">
                <rect x="320" y="55" width="14" height="150" rx="3" />
                <path d="M320 205 L327 225 L334 205 Z" />
                <rect x="320" y="55" width="14" height="20" rx="2" />
                <line x1="327" y1="75" x2="327" y2="205" strokeWidth="0.6" strokeOpacity="0.3" />
              </g>

              {/* Notebook */}
              <g strokeWidth="1.5" className="text-foreground">
                <rect x="370" y="70" width="90" height="120" rx="2" />
                <rect x="370" y="70" width="12" height="120" rx="1" />
                <line x1="395" y1="95" x2="448" y2="95" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="395" y1="110" x2="448" y2="110" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="395" y1="125" x2="448" y2="125" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="395" y1="140" x2="440" y2="140" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="395" y1="155" x2="445" y2="155" strokeWidth="0.8" strokeOpacity="0.4" />
                {[85, 100, 115, 130, 145, 160, 175].map(y => (
                  <circle key={y} cx="376" cy={y} r="1.5" fill="currentColor" stroke="none" opacity="0.4" />
                ))}
              </g>

              {/* Gift box / packaging */}
              <g strokeWidth="1.5" className="text-foreground">
                <rect x="510" y="110" width="100" height="90" rx="1" />
                <rect x="510" y="90" width="100" height="22" rx="1" />
                <line x1="560" y1="90" x2="560" y2="200" strokeWidth="0.8" />
                <line x1="510" y1="112" x2="610" y2="112" strokeWidth="0.8" strokeOpacity="0.4" />
                {/* ribbon bow */}
                <path d="M545 90 Q540 75 530 78 Q528 88 545 90" strokeOpacity="0.6" />
                <path d="M575 90 Q580 75 590 78 Q592 88 575 90" strokeOpacity="0.6" />
                <path d="M545 90 Q560 84 575 90" strokeOpacity="0.6" />
              </g>

              {/* Bamboo stalks right */}
              <g strokeWidth="1.5" className="text-primary">
                <line x1="700" y1="220" x2="700" y2="50" />
                <line x1="715" y1="220" x2="715" y2="62" />
                {[70,110,150,190].map(y => <line key={y} x1="695" y1={y} x2="720" y2={y} strokeWidth="0.8" strokeOpacity="0.5" />)}
                <path d="M700 90 Q680 78 672 88 Q685 100 700 90 Z" strokeOpacity="0.6" />
                <path d="M715 130 Q735 118 742 128 Q730 140 715 130 Z" strokeOpacity="0.6" />
              </g>

              {/* Ground line */}
              <line x1="40" y1="228" x2="760" y2="228" strokeWidth="0.5" className="text-border" />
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
                    Sustainability in branded merchandise has moved from a nice-to-have to a genuine brand
                    differentiator. And within the growing range of eco-friendly materials available, bamboo
                    has emerged as one of the most versatile, commercially viable, and visually compelling options.
                    Brands in both the US and EU are adding bamboo products to their merchandise programmes —
                    and for good reason.
                  </p>
                </div>

                {/* Section 1 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Why Bamboo?
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Bamboo is one of the fastest-growing plants on earth — it can reach full maturity in as
                    little as three to five years, compared to decades for hardwood timber. It requires no
                    pesticides, very little water, and naturally regenerates from its root system without
                    replanting. These properties make it one of the most renewable raw materials available
                    for product manufacturing.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    From a brand perspective, bamboo also carries strong visual and tactile appeal. Products
                    made from bamboo have a warm, natural aesthetic that reads as premium without being
                    inaccessible. They photograph well, feel considered, and communicate values of quality
                    and environmental responsibility simultaneously.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    It is worth noting that the bamboo product category covers a wide range of manufacturing
                    processes — from pressed bamboo fibre used in drinkware to woven bamboo-cotton blends
                    used in apparel accessories. Understanding the distinctions helps brands make better
                    sourcing decisions.
                  </p>
                </div>

                {/* Callout */}
                <blockquote className="border-l-4 border-primary pl-6 py-2">
                  <p className="font-heading text-2xl font-light italic text-foreground leading-snug">
                    "Bamboo products let brands say something real about their values — without compromising on quality or shelf appeal."
                  </p>
                  <footer className="mt-3 text-xs text-muted-foreground uppercase tracking-wider">— MACV Product Team</footer>
                </blockquote>

                {/* Section 2 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Bamboo Product Categories We Offer
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    MACV offers bamboo products across three main categories, each suitable for different
                    branding applications and audience types:
                  </p>

                  <div className="flex flex-col gap-6">
                    {/* Drinkware */}
                    <div>
                      <div className="flex items-center gap-4 mb-3">
                        <span className="font-heading text-3xl font-light text-primary/30 leading-none select-none">01</span>
                        <h3 className="font-heading text-2xl font-light text-foreground">Bamboo Drinkware</h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-3">
                        Bamboo fibre cups, travel mugs, and tumblers are among our most popular eco-friendly
                        products. Typically made from a blend of bamboo fibre and food-safe binding agents,
                        these products offer a natural look and feel with good durability for daily use.
                      </p>
                      <div className="border-l-4 border-primary/30 pl-4 py-1">
                        <p className="text-sm text-muted-foreground">
                          <span className="text-foreground font-medium">Key note:</span> Bamboo fibre drinkware
                          is generally suitable for cold beverages and warm drinks (not boiling). Full branding
                          via laser engraving or wrap printing is available. All food-contact products are tested
                          to EU and US food safety standards.
                        </p>
                      </div>
                    </div>

                    {/* Stationery */}
                    <div>
                      <div className="flex items-center gap-4 mb-3">
                        <span className="font-heading text-3xl font-light text-primary/30 leading-none select-none">02</span>
                        <h3 className="font-heading text-2xl font-light text-foreground">Bamboo Stationery</h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-3">
                        Pens, pencils, rulers, and notebooks with bamboo covers or bamboo-fibre construction
                        are a strong choice for corporate gifting, conference merchandise, and welcome kits.
                        Bamboo stationery is lightweight, looks polished, and ships efficiently — making it
                        practical for both small and large volume programmes.
                      </p>
                      <div className="border-l-4 border-primary/30 pl-4 py-1">
                        <p className="text-sm text-muted-foreground">
                          <span className="text-foreground font-medium">Popular options:</span> Laser-engraved
                          bamboo pens, A5 bamboo-cover notebooks with recycled paper pages, and bamboo USB drives.
                          All available with low MOQ.
                        </p>
                      </div>
                    </div>

                    {/* Packaging */}
                    <div>
                      <div className="flex items-center gap-4 mb-3">
                        <span className="font-heading text-3xl font-light text-primary/30 leading-none select-none">03</span>
                        <h3 className="font-heading text-2xl font-light text-foreground">Bamboo Packaging & Accessories</h3>
                      </div>
                      <p className="text-muted-foreground leading-relaxed mb-3">
                        Bamboo gift boxes, trays, and packaging inserts add a premium unboxing experience
                        while keeping the environmental footprint low. Paired with recycled tissue paper or
                        seed paper cards, bamboo packaging creates a fully sustainable presentation that
                        customers notice and remember.
                      </p>
                      <div className="border-l-4 border-primary/30 pl-4 py-1">
                        <p className="text-sm text-muted-foreground">
                          <span className="text-foreground font-medium">Also available:</span> Bamboo phone
                          stands, bamboo coasters, and small bamboo home accessories — all suitable for
                          branded merchandise programmes.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Certifications & What to Look For
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Not all bamboo products are created equal. When evaluating a bamboo merchandise supplier,
                    these are the certifications and checks that matter:
                  </p>

                  <div className="flex flex-col gap-4">
                    {[
                      {
                        cert: "FSC® Certification",
                        desc: "The Forest Stewardship Council certifies that bamboo is sourced from responsibly managed forests. FSC-certified bamboo products are the gold standard for verifiable sustainable sourcing.",
                      },
                      {
                        cert: "OEKO-TEX® Standard 100",
                        desc: "For bamboo-cotton blended textiles (scarves, socks, towels), OEKO-TEX® certification ensures no harmful substances are present in the finished product.",
                      },
                      {
                        cert: "Food Safety Testing (FDA / EU)",
                        desc: "For bamboo drinkware and food-contact products, ensure the supplier provides food safety test reports aligned with FDA (US) or EU food contact material regulations.",
                      },
                      {
                        cert: "REACH Compliance",
                        desc: "All bamboo products supplied by MACV for EU distribution are tested for REACH compliance. Documentation is provided as standard.",
                      },
                    ].map((item) => (
                      <div key={item.cert} className="flex gap-4 items-start">
                        <div className="mt-1 h-2 w-2 shrink-0 bg-primary" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.cert}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed mt-1">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 4 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Cost Considerations
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Bamboo products typically sit at a slight price premium over conventional plastic or
                    non-certified alternatives — usually 15–30% higher depending on the product type and
                    customisation level. However, the gap has narrowed significantly as bamboo manufacturing
                    has scaled, and the perceived value uplift for the end recipient often more than offsets
                    the difference.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    For brands calculating ROI on merchandise, bamboo products consistently perform well on
                    retention and social sharing metrics. Recipients are more likely to keep and use a bamboo
                    tumbler or notebook than a plastic equivalent, which extends brand visibility per unit spent.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Production lead times for bamboo products are broadly in line with standard merchandise:
                    typically <strong className="text-foreground font-medium">30–45 days</strong> from artwork
                    approval to dispatch, with sample runs available before committing to full production.
                  </p>
                </div>

                {/* CTA */}
                <div className="bg-muted/30 border border-border p-8 flex flex-col gap-4">
                  <h3 className="font-heading text-2xl font-light text-foreground">
                    Add Bamboo to Your Merchandise Programme
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    All bamboo products are available through MACV on an OEM or ODM basis, with low minimum
                    order quantities and full certification documentation for both US and EU markets. Tell us
                    what you are looking for and we will come back with options, pricing, and samples within 24 hours.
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
                      "Why Bamboo?",
                      "Bamboo Drinkware",
                      "Bamboo Stationery",
                      "Bamboo Packaging",
                      "Certifications to Look For",
                      "Cost Considerations",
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
                    Interested in bamboo merchandise?
                  </p>
                  <p className="text-xs text-primary-foreground/70 leading-relaxed">
                    Low MOQ, full certification, and samples available before production.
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
                  date: "Jan 22, 2026",
                  category: "Trends",
                  title: "5 Trending Merchandise Items for 2026",
                  slug: "/news/trending-merchandise-2026",
                },
                {
                  date: "Feb 10, 2026",
                  category: "Compliance",
                  title: "EU Textile Regulations 2026: What Brands Need to Know",
                  slug: "/news/eu-textile-regulations-2026",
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

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Bamboo Products: The Eco Alternative Your Brand Needs",
            "description": "Bamboo drinkware, stationery, and packaging are fast becoming the go-to choice for brands with sustainability commitments. Explore the options, certifications, and cost considerations.",
            "datePublished": "2024-11-20",
            "dateModified": "2024-11-20",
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
            "keywords": "bamboo branded merchandise, eco-friendly bamboo products, sustainable merchandise OEM, bamboo drinkware, bamboo stationery",
            "articleSection": "Sustainability",
            "inLanguage": "en-US",
          }),
        }}
      />
    </main>
  )
}
