import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "News & Updates | MACV",
  description:
    "Industry insights, product launches, and company news from MACV — your merchandise partner across US & EU markets.",
}

const articles = [
  {
    date: "Feb 10, 2025",
    isoDate: "2025-02-10",
    category: "Compliance",
    title: "EU Textile Regulations 2025: What Brands Need to Know",
    excerpt:
      "The EU's updated textile labelling and sustainability directives come into force this year. We break down what the changes mean for brands selling into European markets.",
    slug: "eu-textile-regulations-2025",
  },
  {
    date: "Jan 22, 2026",
    isoDate: "2026-01-22",
    category: "Trends",
    title: "5 Trending Merchandise Items for 2026",
    excerpt:
      "From custom drinkware to biodegradable packaging inserts, these are the product categories generating the most demand from brands in our portfolio this year.",
    slug: "trending-merchandise-2026",
  },
  {
    date: "Jan 8, 2025",
    isoDate: "2025-01-08",
    category: "Updates",
    title: "New Minimum Order Quantities for Hardgoods",
    excerpt:
      "Following production upgrades at two of our key hardgoods facilities, we are pleased to announce revised MOQs across several popular categories — making branded products accessible at smaller scales.",
    slug: "new-moqs-hardgoods",
  },
  {
    date: "Dec 12, 2024",
    isoDate: "2024-12-12",
    category: "Company News",
    title: "Holiday Season Recap: Record Orders Fulfilled",
    excerpt:
      "Q4 2024 was our busiest quarter to date. We reflect on the lessons learned, the logistics challenges navigated, and the brands we were proud to support through the peak season.",
    slug: "holiday-season-recap-2024",
  },
  {
    date: "Nov 20, 2024",
    isoDate: "2024-11-20",
    category: "Sustainability",
    title: "Bamboo Products: The Eco Alternative Your Brand Needs",
    excerpt:
      "Bamboo drinkware, stationery, and packaging are fast becoming the go-to choice for brands with sustainability commitments. We explore the options, certifications, and cost considerations.",
    slug: "bamboo-products-eco-alternative",
  },
]


export default function NewsPage() {
  return (
    <main className="bg-background text-foreground">
      {/* ── Page Header ───────────────────────────────────────────────── */}
      <section className="px-6 pt-28 pb-16 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-heading text-6xl font-light leading-tight tracking-tight">
            News &amp; Updates
          </h1>
          <div className="mt-6 h-px w-16 bg-primary" />
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Stay in the loop with our latest updates, industry trends, and behind-the-scenes news from the MACV team.
          </p>
        </div>
      </section>

      {/* ── Featured Article ──────────────────────────────────────────── */}
      <section className="px-6 pb-16 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/news/trending-merchandise-2026"
            className="group block border border-border bg-card transition-colors hover:border-primary/40"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Illustration */}
              <div className="flex items-center justify-center border-b border-border bg-muted/30 p-12 lg:border-b-0 lg:border-r">
                <svg
                  viewBox="0 0 280 220"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full max-w-[260px] opacity-80"
                  aria-hidden="true"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {/* Tumbler */}
                  <g strokeWidth="1.5" className="text-primary/50">
                    <path d="M 48 50 L 40 160 L 82 160 L 74 50 Z" />
                    <line x1="43" y1="68" x2="78" y2="68" strokeWidth="0.8" />
                    <ellipse cx="61" cy="50" rx="13" ry="4" />
                    <ellipse cx="61" cy="160" rx="21" ry="6" />
                    <path d="M 44 82 Q 36 108 44 134" strokeWidth="1" strokeDasharray="3 3" />
                  </g>

                  {/* Tote bag */}
                  <g strokeWidth="1.5" className="text-foreground/60">
                    <rect x="105" y="88" width="90" height="82" rx="2" />
                    <path d="M 123 88 Q 123 68 150 68 Q 177 68 177 88" />
                    <line x1="105" y1="112" x2="195" y2="112" strokeWidth="0.8" />
                    <text x="130" y="138" fontSize="9" fontFamily="serif" fill="currentColor" stroke="none">BRAND</text>
                  </g>

                  {/* Cap */}
                  <g strokeWidth="1.5" className="text-primary/60">
                    <path d="M 210 105 Q 210 78 240 78 Q 270 78 270 105" />
                    <rect x="203" y="105" width="74" height="10" rx="5" />
                    <line x1="210" y1="105" x2="270" y2="105" strokeWidth="0.8" />
                    <path d="M 220 105 Q 240 97 260 105" strokeWidth="0.8" strokeDasharray="3 3" />
                  </g>

                  {/* Ground line */}
                  <line
                    x1="20"
                    y1="185"
                    x2="260"
                    y2="185"
                    stroke="currentColor"
                    strokeWidth="0.6"
                    strokeOpacity="0.15"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center gap-4 p-8 lg:p-10">
                <div className="flex items-center gap-3">
                  <time
                    dateTime="2026-01-22"
                    className="text-sm text-muted-foreground"
                  >
                    January 22, 2026
                  </time>
                </div>
                <h2 className="font-heading text-3xl font-light leading-snug text-foreground group-hover:text-primary transition-colors">
                  5 Trending Merchandise Items for 2026
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  From custom drinkware to biodegradable packaging inserts,
                  these are the product categories generating the most demand
                  from brands in our portfolio — and why they matter for your
                  next campaign.
                </p>
                <div className="mt-2">
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-4">
                    Read More →
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ── Article Grid ──────────────────────────────────────────────── */}
      <section className="px-6 pb-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/news/${article.slug}`}
                className="group flex flex-col border border-border bg-card transition-colors hover:border-primary/40"
              >
                {/* Placeholder image area */}
                <div className="h-40 w-full bg-muted/50" />

                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center gap-2">
                    <time
                      dateTime={article.isoDate}
                      className="text-xs text-muted-foreground"
                    >
                      {article.date}
                    </time>
                  </div>
                  <h3 className="font-heading text-xl font-light leading-snug text-foreground group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-auto pt-2">
                    <span className="text-xs font-medium text-primary underline underline-offset-4">
                      Read More →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
