import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "EU Textile Regulations 2026: What Brands Need to Know | MACV",
  description:
    "The EU's updated textile labelling and sustainability directives are in force. We break down what the changes mean for brands selling into European markets in 2026.",
  keywords: [
    "EU textile regulations 2026",
    "ESPR textile",
    "EU textile labelling directive",
    "REACH compliance apparel",
    "sustainable textile EU",
    "branded merchandise EU compliance",
    "MACV EU sourcing",
  ],
  openGraph: {
    title: "EU Textile Regulations 2026: What Brands Need to Know",
    description:
      "The EU's updated textile labelling and sustainability directives are in force. We break down what the changes mean for brands selling into European markets in 2026.",
    type: "article",
    publishedTime: "2026-02-10T00:00:00Z",
    authors: ["MACV Team"],
  },
  alternates: {
    canonical: "/news/eu-textile-regulations-2026",
  },
}

export default function EuTextileRegulations2026Page() {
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
                <li className="text-foreground">EU Textile Regulations 2026</li>
              </ol>
            </nav>

            {/* Date */}
            <div className="flex items-center gap-4 mb-6">
              <time dateTime="2026-02-10" className="text-xs text-muted-foreground font-sans tracking-wider">
                February 10, 2026
              </time>
              <span className="text-xs text-muted-foreground font-sans">·</span>
              <span className="text-xs text-muted-foreground font-sans">7 min read</span>
            </div>

            {/* H1 */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-foreground mb-6">
              EU Textile Regulations 2026:{" "}
              <em className="italic">What Brands Need to Know</em>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl font-sans">
              The EU's updated textile labelling and sustainability directives are now in force.
              For brands sourcing or selling apparel, bags, and accessories into European markets,
              compliance is no longer optional — here is what has changed and how to stay ahead.
            </p>
          </div>
        </section>

        {/* ── Featured SVG Illustration ─────────────────────────────────── */}
        <section className="px-6 py-12 md:px-16 lg:px-24 bg-muted/20 border-b border-border" aria-hidden="true">
          <div className="mx-auto max-w-4xl flex justify-center">
            <svg viewBox="0 0 800 280" width="100%" className="max-w-3xl opacity-70" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              {/* EU circle of stars motif */}
              <g strokeWidth="1" className="text-primary">
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 - 90) * (Math.PI / 180)
                  const cx = 120 + Math.cos(angle) * 38
                  const cy = 140 + Math.sin(angle) * 38
                  return <circle key={i} cx={cx} cy={cy} r="4" fill="currentColor" stroke="none" opacity="0.5" />
                })}
                <circle cx="120" cy="140" r="52" strokeWidth="0.8" strokeOpacity="0.2" />
              </g>

              {/* Label / hang tag */}
              <g strokeWidth="1.5" className="text-foreground">
                <rect x="230" y="80" width="80" height="110" rx="2" />
                <circle cx="270" cy="92" r="5" />
                <line x1="270" y1="80" x2="270" y2="65" />
                <line x1="250" y1="115" x2="310" y2="115" strokeWidth="0.8" />
                <line x1="250" y1="128" x2="300" y2="128" strokeWidth="0.8" />
                <line x1="250" y1="141" x2="295" y2="141" strokeWidth="0.8" />
                <line x1="250" y1="154" x2="305" y2="154" strokeWidth="0.8" />
              </g>

              {/* Fabric / textile roll */}
              <g strokeWidth="1.5" className="text-foreground">
                <ellipse cx="460" cy="140" rx="18" ry="70" />
                <rect x="460" y="70" width="100" height="140" rx="0" />
                <ellipse cx="560" cy="140" rx="18" ry="70" />
                <line x1="460" y1="100" x2="560" y2="100" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="460" y1="120" x2="560" y2="120" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="460" y1="140" x2="560" y2="140" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="460" y1="160" x2="560" y2="160" strokeWidth="0.8" strokeOpacity="0.4" />
                <line x1="460" y1="180" x2="560" y2="180" strokeWidth="0.8" strokeOpacity="0.4" />
              </g>

              {/* Checkmark / compliance shield */}
              <g strokeWidth="1.5" className="text-primary">
                <path d="M 660 80 L 720 104 L 720 150 Q 720 190 690 210 Q 660 190 660 150 Z" strokeOpacity="0.6" />
                <polyline points="674,148 686,162 710,130" strokeWidth="2.5" />
              </g>

              {/* Ground line */}
              <line x1="40" y1="230" x2="760" y2="230" strokeWidth="0.5" className="text-border" />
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
                    The European Union has significantly tightened its requirements for textile products entering
                    the European market. In 2026, several key directives have come into full effect, covering
                    everything from fibre composition labelling to mandatory digital product passports. For brands
                    working with MACV or any other supplier, understanding these changes is essential to avoid
                    customs delays, fines, and reputational risk.
                  </p>
                </div>

                {/* Section 1 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    The Key Regulatory Changes in 2026
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    The EU's updated textile framework builds on three overlapping legislative pillars:
                    the revised Textile Labelling Regulation, the Ecodesign for Sustainable Products Regulation
                    (ESPR), and the EU Strategy for Sustainable and Circular Textiles. Together, they raise the
                    bar for what brands must disclose, prove, and document before selling into the EU.
                  </p>

                  <div className="flex flex-col gap-4 mt-4">
                    {[
                      {
                        title: "Mandatory Fibre Composition Labelling",
                        desc: "All textile products must carry a clear label listing fibre composition by percentage, in the language(s) of the country of sale. Vague terms like 'natural' or 'eco-fabric' are no longer accepted without certification backing.",
                      },
                      {
                        title: "Digital Product Passport (DPP)",
                        desc: "Under ESPR, certain textile categories must carry a Digital Product Passport — a scannable identifier linking to traceable supply chain and sustainability data. Phased implementation begins in 2026 with apparel categories.",
                      },
                      {
                        title: "Recycled Content Verification",
                        desc: "Claims of recycled content (e.g. 'made from recycled plastic bottles') must be verified by a recognised third-party standard such as the Global Recycled Standard (GRS) or equivalent.",
                      },
                      {
                        title: "Extended Producer Responsibility (EPR)",
                        desc: "Brands placing textiles on the EU market are now subject to EPR obligations in several member states, including France and Germany. This requires registration with national EPR schemes and contribution to textile collection and recycling programmes.",
                      },
                    ].map((item) => (
                      <div key={item.title} className="flex gap-4 items-start">
                        <div className="mt-1 h-2 w-2 shrink-0 bg-primary" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.title}</p>
                          <p className="text-sm text-muted-foreground leading-relaxed mt-1">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Callout */}
                <blockquote className="border-l-4 border-primary pl-6 py-2">
                  <p className="font-heading text-2xl font-light italic text-foreground leading-snug">
                    "In 2026, compliance documentation is as important as the product itself — brands without proper certification risk being turned away at EU borders."
                  </p>
                  <footer className="mt-3 text-xs text-muted-foreground uppercase tracking-wider">— MACV Compliance Team</footer>
                </blockquote>

                {/* Section 2 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Which Product Categories Are Affected?
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    The regulations apply broadly to all textile products sold in the EU, but the most immediate
                    impact is felt across these categories common in branded merchandise:
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { category: "Apparel", note: "T-shirts, polos, hoodies, outerwear — all require fibre labelling and REACH compliance" },
                      { category: "Bags & Totes", note: "Textile bags are covered under the labelling directive; recycled-content claims require GRS certification" },
                      { category: "Headwear", note: "Caps and beanies with fabric components fall under fibre composition rules" },
                      { category: "Socks & Accessories", note: "Scarves, socks, and woven patches require labelling if textile content exceeds defined thresholds" },
                      { category: "Towels & Home Textiles", note: "Subject to OEKO-TEX® or equivalent certification for chemical safety" },
                      { category: "Packaging with Textile Elements", note: "Fabric gift bags and textile-lined boxes are treated as textile products under the directive" },
                    ].map((item) => (
                      <div key={item.category} className="border border-border p-4 flex flex-col gap-1.5">
                        <h3 className="font-heading text-lg font-light text-foreground">{item.category}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{item.note}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 3 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Certifications That Matter
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    For brands sourcing from MACV, the following certifications are directly relevant to EU
                    compliance in 2026. We provide documentation for all of these as standard on eligible products:
                  </p>

                  <div className="flex flex-col gap-4">
                    {[
                      {
                        cert: "REACH Compliance",
                        desc: "EU REACH Regulation restricts the use of hazardous substances in textile products. All MACV products supplied for EU distribution include REACH test reports.",
                      },
                      {
                        cert: "OEKO-TEX® Standard 100",
                        desc: "Certifies that every component of a finished product has been tested for harmful substances. Particularly important for skin-contact textiles such as apparel, socks, and scarves.",
                      },
                      {
                        cert: "GOTS — Global Organic Textile Standard",
                        desc: "Required if you are making 'organic' claims on your products. GOTS covers the entire supply chain from raw fibre to finished product.",
                      },
                      {
                        cert: "GRS — Global Recycled Standard",
                        desc: "Required for any product claiming recycled content. Covers both pre- and post-consumer recycled materials across fabric and filling.",
                      },
                      {
                        cert: "EU Ecolabel",
                        desc: "Optional but increasingly valued by EU retailers and public procurement bodies. Demonstrates reduced environmental impact across the product lifecycle.",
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
                    What This Means for Your Brand
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    If you are a brand sourcing merchandise for distribution in the EU — whether directly or
                    through a retail partner — you are responsible for ensuring that products meet the applicable
                    requirements before they enter the market. Ignorance of the rules is not a defence, and
                    non-compliance can result in product recalls, fines, and removal from sale.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Practically, this means you need to:
                  </p>
                  <div className="flex flex-col gap-3">
                    {[
                      "Ensure all products have correct fibre composition labels in the appropriate EU language(s)",
                      "Request and retain test reports (REACH, OEKO-TEX®) from your supplier before importing",
                      "Verify that any sustainability or recycled-content claims are backed by recognised certification",
                      "Register with national EPR schemes if placing over the threshold volume of textiles on the market in France, Germany, or other applicable member states",
                      "Begin preparing for Digital Product Passport requirements if your product category falls within the 2026–2027 ESPR rollout schedule",
                    ].map((item) => (
                      <div key={item} className="flex gap-4 items-start">
                        <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                        <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 5 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    How MACV Supports EU Compliance
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    MACV has been supplying brands in both the US and EU markets since our founding, and
                    compliance documentation is built into our standard supply process — not treated as an add-on.
                    For every order destined for EU distribution, we provide:
                  </p>
                  <div className="flex flex-col gap-3 mb-4">
                    {[
                      "REACH test reports from accredited third-party laboratories",
                      "Fibre composition data and care label specifications",
                      "OEKO-TEX® or equivalent certification on applicable product lines",
                      "GRS and GOTS certification documentation where recycled or organic materials are used",
                      "Country of origin and material traceability records",
                    ].map((item) => (
                      <div key={item} className="flex gap-4 items-start">
                        <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                        <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    We work closely with clients to understand their specific market requirements and ensure
                    every shipment arrives ready for sale. If you are unsure whether your current supplier
                    is meeting the 2026 requirements, we are happy to review your product brief and advise.
                  </p>
                </div>

                {/* CTA */}
                <div className="bg-muted/30 border border-border p-8 flex flex-col gap-4">
                  <h3 className="font-heading text-2xl font-light text-foreground">
                    Need EU-Compliant Merchandise?
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    All MACV products supplied for EU markets come with full compliance documentation as standard.
                    Speak to our team about your requirements and we will confirm certification availability,
                    pricing, and lead times within 24 hours.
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
                      "Key Regulatory Changes",
                      "Affected Product Categories",
                      "Certifications That Matter",
                      "What This Means for Your Brand",
                      "How MACV Supports Compliance",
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
                    Sourcing for EU markets?
                  </p>
                  <p className="text-xs text-primary-foreground/70 leading-relaxed">
                    We provide full compliance documentation with every EU-bound order.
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

      {/* JSON-LD structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "EU Textile Regulations 2026: What Brands Need to Know",
            "description": "The EU's updated textile labelling and sustainability directives are in force. We break down what the changes mean for brands selling into European markets in 2026.",
            "datePublished": "2026-02-10",
            "dateModified": "2026-02-10",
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
            "keywords": "EU textile regulations 2026, ESPR, REACH compliance, textile labelling directive, branded merchandise EU",
            "articleSection": "Compliance",
            "inLanguage": "en-US",
          }),
        }}
      />
    </main>
  )
}
