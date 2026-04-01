import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Spring 2025 Sustainable Softgoods Collection | MACV",
  description:
    "Discover MACV's Spring 2025 sustainable softgoods collection — eco-friendly apparel, bags, headwear, and accessories crafted for brands committed to responsible sourcing. OEM & ODM available.",
  keywords: [
    "sustainable softgoods 2025",
    "eco-friendly merchandise OEM",
    "custom sustainable apparel",
    "branded sustainable bags",
    "MACV Spring 2025",
    "sustainable merchandise supplier",
    "ODM softgoods manufacturer",
  ],
  openGraph: {
    title: "Introducing Our Spring 2025 Sustainable Softgoods Collection",
    description:
      "Explore MACV's latest sustainable softgoods — organic cotton apparel, recycled bags, eco headwear, and more. Serving US & EU brands with low MOQ OEM & ODM solutions.",
    type: "article",
    publishedTime: "2025-03-15T00:00:00Z",
    authors: ["MACV Team"],
  },
  alternates: {
    canonical: "/news/spring-2025",
  },
}

export default function Spring2025Page() {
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
                <li className="text-foreground">Spring 2025 Collection</li>
              </ol>
            </nav>

            {/* Category + Date */}
            <div className="flex items-center gap-4 mb-6">
              <span className="inline-block bg-primary text-primary-foreground text-xs tracking-widest uppercase font-sans px-3 py-1">
                Product Launch
              </span>
              <time dateTime="2025-03-15" className="text-xs text-muted-foreground font-sans tracking-wider">
                March 15, 2025
              </time>
              <span className="text-xs text-muted-foreground font-sans">·</span>
              <span className="text-xs text-muted-foreground font-sans">8 min read</span>
            </div>

            {/* H1 */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight text-foreground mb-6">
              Introducing Our Spring 2025{" "}
              <em className="italic">Sustainable Softgoods</em> Collection
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl font-sans">
              As brands across the US and EU double down on sustainability commitments, MACV is proud to launch
              our most comprehensive eco-conscious softgoods range to date — designed for businesses that want
              responsible sourcing without compromising on quality, aesthetics, or lead time.
            </p>
          </div>
        </section>

        {/* ── Featured SVG Illustration ─────────────────────────────────── */}
        <section className="px-6 py-12 md:px-16 lg:px-24 bg-muted/20 border-b border-border" aria-hidden="true">
          <div className="mx-auto max-w-4xl flex justify-center">
            <svg viewBox="0 0 800 320" width="100%" className="max-w-3xl opacity-70" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              {/* T-shirt */}
              <g strokeWidth="1.5" className="text-foreground">
                <path d="M 80 80 L 55 55 L 100 40 Q 120 65 140 40 L 185 55 L 160 80 L 160 180 Q 160 188 152 188 L 88 188 Q 80 188 80 180 Z" />
                <path d="M 80 80 L 55 55 L 35 70 L 52 108 L 80 100 Z" />
                <path d="M 160 80 L 185 55 L 205 70 L 188 108 L 160 100 Z" />
                <line x1="80" y1="120" x2="160" y2="120" strokeWidth="0.8" strokeDasharray="4 3" />
                <path d="M 100 188 L 100 210 L 140 210 L 140 188" strokeWidth="1" />
              </g>

              {/* Tote bag */}
              <g strokeWidth="1.5" className="text-foreground">
                <rect x="280" y="100" width="120" height="110" rx="2" />
                <path d="M 305 100 Q 305 75 340 75 Q 375 75 375 100" />
                <line x1="280" y1="135" x2="400" y2="135" strokeWidth="0.8" />
                <text x="315" y="165" fontSize="11" fontFamily="serif" fill="currentColor" stroke="none" className="text-muted-foreground">BRAND</text>
              </g>

              {/* Cap */}
              <g strokeWidth="1.5" className="text-foreground">
                <path d="M 470 120 Q 470 80 530 80 Q 590 80 590 120" />
                <rect x="460" y="120" width="140" height="14" rx="7" />
                <path d="M 530 80 L 530 65 L 540 65" strokeWidth="1" />
                <line x1="470" y1="120" x2="590" y2="120" strokeWidth="0.8" />
                <path d="M 490 120 Q 530 108 570 120" strokeWidth="0.8" strokeDasharray="3 3" />
              </g>

              {/* Hoodie */}
              <g strokeWidth="1.5" className="text-foreground">
                <path d="M 650 70 L 625 45 Q 640 30 660 28 Q 680 25 695 28 Q 715 30 730 45 L 705 70 L 705 190 Q 705 198 697 198 L 658 198 Q 650 198 650 190 Z" />
                <path d="M 650 70 L 625 45 L 605 60 L 622 100 L 650 92 Z" />
                <path d="M 705 70 L 730 45 L 750 60 L 733 100 L 705 92 Z" />
                <path d="M 660 28 Q 677 42 695 28" strokeWidth="1.2" />
                <line x1="650" y1="130" x2="705" y2="130" strokeWidth="0.8" strokeDasharray="4 3" />
                <rect x="668" y="190" width="20" height="18" rx="1" strokeWidth="1" />
              </g>

              {/* Leaf accents — sustainability motif */}
              <g strokeWidth="1" className="text-primary">
                <path d="M 220 240 Q 230 220 250 225 Q 245 245 220 240 Z" />
                <path d="M 225 240 L 242 228" strokeDasharray="2 2" />
                <path d="M 430 250 Q 445 228 465 234 Q 458 255 430 250 Z" />
                <path d="M 435 250 L 455 236" strokeDasharray="2 2" />
                <path d="M 620 242 Q 632 222 652 228 Q 646 248 620 242 Z" />
                <path d="M 624 242 L 644 230" strokeDasharray="2 2" />
              </g>

              {/* Ground line */}
              <line x1="40" y1="260" x2="760" y2="260" strokeWidth="0.5" className="text-border" />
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
                    Sustainability in merchandise is no longer a niche demand — it is fast becoming a baseline expectation
                    from brand-conscious consumers in North America and Europe. Our Spring 2025 collection responds directly
                    to that shift, offering a curated range of softgoods produced from certified sustainable materials,
                    with full OEM and ODM options available for businesses of all sizes.
                  </p>
                </div>

                {/* Section 1 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Why Sustainable Softgoods Matter for Your Brand in 2025
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Consumer research consistently shows that over 60% of US and EU shoppers factor sustainability
                    credentials into purchasing decisions. For branded merchandise — items that carry your logo and
                    represent your values — this means the material, production method, and supply chain behind
                    the product are now part of your brand story.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Choosing sustainable softgoods is also increasingly important for regulatory compliance.
                    The EU's Corporate Sustainability Reporting Directive (CSRD) and incoming US SEC climate
                    disclosure rules are pushing brands to document and reduce their supply chain footprint.
                    Partnering with MACV gives you access to materials that are fully traceable and compliant
                    with current and anticipated requirements.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our Spring 2025 line is built on three pillars: <strong className="text-foreground font-medium">certified materials</strong>,{" "}
                    <strong className="text-foreground font-medium">reduced-waste production</strong>, and{" "}
                    <strong className="text-foreground font-medium">transparent supply chains</strong> — all available with
                    low MOQ through our flexible OEM and ODM service.
                  </p>
                </div>

                {/* Highlight callout */}
                <blockquote className="border-l-4 border-primary pl-6 py-2">
                  <p className="font-heading text-2xl font-light italic text-foreground leading-snug">
                    "We believe responsible sourcing and great design are not a trade-off — our Spring 2025 range proves both are achievable at competitive price points."
                  </p>
                  <footer className="mt-3 text-xs text-muted-foreground uppercase tracking-wider">— MACV Product Team</footer>
                </blockquote>

                {/* Section 2 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    What's in the Spring 2025 Sustainable Softgoods Collection
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    The collection spans our full softgoods range, with sustainable variants now available across
                    the following categories:
                  </p>

                  {/* Product categories grid */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      {
                        category: "Apparel",
                        items: "T-shirts, Polos, Hoodies, Outerwear, Knitting Sweaters",
                        materials: "GOTS-certified organic cotton, recycled polyester (GRS), Tencel blends",
                      },
                      {
                        category: "Bags & Backpacks",
                        items: "Tote Bags, School Backpacks, Cross Body Bags, Sports Bags",
                        materials: "Recycled PET canvas, organic cotton canvas, jute",
                      },
                      {
                        category: "Headwear",
                        items: "Caps, Bucket Hats, Beanies",
                        materials: "Organic cotton twill, recycled wool blends",
                      },
                      {
                        category: "Accessories",
                        items: "Scarves, Socks, Woven & Embroidery Patches",
                        materials: "Bamboo-cotton blends, organic wool, natural dyes",
                      },
                      {
                        category: "Towels",
                        items: "Sports Towels, Cotton Towels",
                        materials: "OEKO-TEX® certified cotton, organic terry",
                      },
                      {
                        category: "Pet Products",
                        items: "Dog Walking Street Bags, Pet Bandanas",
                        materials: "Recycled fabric, non-toxic dyes",
                      },
                    ].map((item) => (
                      <div key={item.category} className="border border-border p-5 flex flex-col gap-2">
                        <h3 className="font-heading text-xl font-light text-foreground">{item.category}</h3>
                        <p className="text-sm text-foreground font-medium">{item.items}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          <span className="uppercase tracking-wider text-primary text-[10px] font-medium">Materials: </span>
                          {item.materials}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 3 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Material Certifications We Work With
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Every sustainable material in our Spring 2025 collection is backed by recognized third-party
                    certifications. When you order through MACV, you receive full documentation to support your
                    own brand claims and compliance reporting.
                  </p>

                  <div className="flex flex-col gap-4">
                    {[
                      {
                        cert: "GOTS — Global Organic Textile Standard",
                        desc: "The world's leading textile processing standard for organic fibres, covering ecological and social criteria along the entire supply chain.",
                      },
                      {
                        cert: "GRS — Global Recycled Standard",
                        desc: "Verifies recycled content and responsible social, environmental, and chemical practices in the production of recycled materials.",
                      },
                      {
                        cert: "OEKO-TEX® Standard 100",
                        desc: "Tests every component of a finished product — including threads, buttons, and prints — for harmful substances.",
                      },
                      {
                        cert: "REACH (EU) / CPSC (US)",
                        desc: "All products meet applicable EU REACH chemical regulations and US Consumer Product Safety Commission requirements.",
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
                    OEM & ODM: How We Work With Your Brand
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Whether you have a finished design ready for production (OEM) or need our team to develop
                    a product from a brief or concept (ODM), our Spring 2025 collection is fully accessible
                    through both routes.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Unlike large-scale manufacturers that set prohibitive minimum order quantities, we cater
                    specifically to businesses looking for customized, limited-run productions. This makes
                    sustainable branded merchandise viable for startups, boutique brands, and enterprises
                    alike — without requiring warehouse-scale commitments.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our typical production lead time is <strong className="text-foreground font-medium">30 to 45 days</strong> from
                    artwork approval to dispatch, with dedicated account management throughout. Samples are
                    available before full production runs.
                  </p>
                </div>

                {/* Section 5 */}
                <div>
                  <h2 className="font-heading text-3xl font-light text-foreground mb-4">
                    Serving US and EU Markets
                  </h2>
                  <div className="h-px w-10 bg-primary mb-6" />
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    MACV operates with a strong understanding of both the North American and European markets.
                    All products in our Spring 2025 collection are tested and documented to meet applicable
                    standards in both regions, including EU textile labelling directives and US product
                    safety regulations.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Our agile supply chain enables us to respond quickly to market trends, helping clients
                    stay competitive and launch seasonal merchandise on schedule. Whether you are based in
                    New York or Amsterdam, our team is available Mon–Fri to support your inquiry and sampling process.
                  </p>
                </div>

                {/* CTA */}
                <div className="bg-muted/30 border border-border p-8 flex flex-col gap-4">
                  <h3 className="font-heading text-2xl font-light text-foreground">
                    Request a Sample or Quote
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Interested in any products from the Spring 2025 sustainable softgoods collection?
                    Contact our team to request samples, pricing, or a custom quote. We respond within 24 hours on business days.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-xs tracking-widest uppercase font-sans font-medium hover:bg-primary/90 transition-colors"
                    >
                      Get a Quote
                    </Link>
                    <Link
                      href="/products?cat=softgoods"
                      className="inline-flex items-center gap-2 border border-foreground text-foreground px-6 py-3 text-xs tracking-widest uppercase font-sans font-medium hover:bg-foreground hover:text-background transition-colors"
                    >
                      View Softgoods
                    </Link>
                  </div>
                </div>

              </div>

              {/* Sidebar */}
              <aside className="flex flex-col gap-6 lg:sticky lg:top-28">

                {/* Article info */}
                <div className="border border-border p-5 flex flex-col gap-4">
                  <h3 className="text-xs uppercase tracking-widest font-sans font-medium text-foreground">Article Details</h3>
                  <div className="flex flex-col gap-3 text-sm">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Published</p>
                      <p className="text-foreground">March 15, 2025</p>
                    </div>
                    <div className="h-px bg-border" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Category</p>
                      <span className="inline-block bg-primary/10 text-primary text-xs px-2 py-1 tracking-wider uppercase">Product Launch</span>
                    </div>
                    <div className="h-px bg-border" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Topics</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Softgoods", "Sustainability", "OEM", "ODM", "Spring 2025", "US & EU"].map(tag => (
                          <span key={tag} className="text-xs border border-border px-2 py-0.5 text-muted-foreground">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick links */}
                <div className="border border-border p-5 flex flex-col gap-3">
                  <h3 className="text-xs uppercase tracking-widest font-sans font-medium text-foreground">In This Article</h3>
                  <nav className="flex flex-col gap-2">
                    {[
                      "Why Sustainable Softgoods Matter",
                      "What's in the Collection",
                      "Material Certifications",
                      "OEM & ODM Options",
                      "Serving US and EU Markets",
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
                    Ready to order from the Spring 2025 collection?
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
                  date: "Jan 22, 2025",
                  category: "Trends",
                  title: "5 Trending Merchandise Items for 2025",
                  slug: "/news/trending-merchandise-2025",
                },
                {
                  date: "Feb 10, 2025",
                  category: "Compliance",
                  title: "EU Textile Regulations 2025: What Brands Need to Know",
                  slug: "/news/eu-textile-regulations-2025",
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
            "headline": "Introducing Our Spring 2025 Sustainable Softgoods Collection",
            "description": "Discover MACV's Spring 2025 sustainable softgoods collection — eco-friendly apparel, bags, headwear, and accessories crafted for brands committed to responsible sourcing.",
            "datePublished": "2025-03-15",
            "dateModified": "2025-03-15",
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
            "keywords": "sustainable softgoods, OEM merchandise, ODM apparel, eco-friendly branded merchandise, GOTS organic cotton, recycled fabric merchandise",
            "articleSection": "Product Launch",
            "inLanguage": "en-US",
          }),
        }}
      />
    </main>
  )
}
