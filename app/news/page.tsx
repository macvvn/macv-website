import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "News & Updates | MACV",
  description:
    "Industry insights, product launches, and company news from MACV — your merchandise partner across US & EU markets.",
}

const articles = [
  {
    date: "Feb 28, 2025",
    isoDate: "2025-02-28",
    category: "Events",
    title: "Trade Show Recap: ISS Long Beach 2025",
    excerpt:
      "We attended ISS Long Beach with a packed schedule of client meetings and product previews. Here are the highlights and key trends we observed on the show floor.",
    slug: "iss-long-beach-2025",
  },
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
    date: "Jan 22, 2025",
    isoDate: "2025-01-22",
    category: "Trends",
    title: "5 Trending Merchandise Items for 2025",
    excerpt:
      "From premium drinkware to biodegradable packaging inserts, these are the product categories generating the most demand from brands in our portfolio this year.",
    slug: "trending-merchandise-2025",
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

const categoryColors: Record<string, string> = {
  Events: "bg-primary/10 text-primary",
  Compliance: "bg-primary/10 text-primary",
  Trends: "bg-primary/10 text-primary",
  Updates: "bg-primary/10 text-primary",
  "Company News": "bg-primary/10 text-primary",
  Sustainability: "bg-primary/10 text-primary",
  "Product Launch": "bg-primary text-primary-foreground",
}

export default function NewsPage() {
  return (
    <main className="bg-background text-foreground">
      {/* ── Page Header ───────────────────────────────────────────────── */}
      <section className="px-6 pt-24 pb-16 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-heading text-6xl font-light leading-tight tracking-tight">
            News &amp; Updates
          </h1>
          <div className="mt-6 h-px w-16 bg-primary" />
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Industry insights, product launches, and company news.
          </p>
        </div>
      </section>

      {/* ── Featured Article ──────────────────────────────────────────── */}
      <section className="px-6 pb-16 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/news/spring-2025"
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
                >
                  {/* Sketch-style clothing on hangers */}
                  {/* Hanger rod */}
                  <line
                    x1="40"
                    y1="48"
                    x2="240"
                    y2="48"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="text-foreground/30"
                  />
                  {/* Hanger hook */}
                  <path
                    d="M140 20 Q148 12 148 20 Q148 30 140 34"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    fill="none"
                    className="text-foreground/40"
                  />
                  <line
                    x1="140"
                    y1="34"
                    x2="140"
                    y2="48"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-foreground/40"
                  />

                  {/* Item 1: T-shirt (left) */}
                  <g className="text-primary/50">
                    <line
                      x1="72"
                      y1="48"
                      x2="72"
                      y2="52"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    {/* hanger shape */}
                    <path
                      d="M72 52 Q60 60 52 68"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M72 52 Q84 60 92 68"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* body */}
                    <rect
                      x="52"
                      y="68"
                      width="40"
                      height="55"
                      rx="0"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    {/* sketch lines */}
                    <line
                      x1="56"
                      y1="80"
                      x2="56"
                      y2="118"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      strokeOpacity="0.4"
                    />
                    <line
                      x1="64"
                      y1="78"
                      x2="64"
                      y2="118"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      strokeOpacity="0.4"
                    />
                  </g>

                  {/* Item 2: Dress / longer garment (centre) */}
                  <g className="text-foreground/50">
                    <line
                      x1="140"
                      y1="48"
                      x2="140"
                      y2="56"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M140 56 Q125 64 116 72"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M140 56 Q155 64 164 72"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* A-line skirt shape */}
                    <path
                      d="M116 72 L110 165 L170 165 L164 72 Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    <line
                      x1="122"
                      y1="85"
                      x2="118"
                      y2="158"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      strokeOpacity="0.35"
                    />
                    <line
                      x1="132"
                      y1="83"
                      x2="129"
                      y2="160"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      strokeOpacity="0.35"
                    />
                    <line
                      x1="148"
                      y1="83"
                      x2="151"
                      y2="160"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      strokeOpacity="0.35"
                    />
                    <line
                      x1="158"
                      y1="85"
                      x2="162"
                      y2="158"
                      stroke="currentColor"
                      strokeWidth="0.6"
                      strokeOpacity="0.35"
                    />
                  </g>

                  {/* Item 3: Jacket (right) */}
                  <g className="text-primary/60">
                    <line
                      x1="208"
                      y1="48"
                      x2="208"
                      y2="54"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M208 54 Q196 62 186 70"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M208 54 Q220 62 230 70"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* body */}
                    <rect
                      x="186"
                      y="70"
                      width="44"
                      height="58"
                      rx="0"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      fill="none"
                    />
                    {/* lapels */}
                    <path
                      d="M208 70 L204 86 L208 82 L212 86 L208 70"
                      stroke="currentColor"
                      strokeWidth="1"
                      fill="none"
                    />
                    {/* buttons */}
                    <circle cx="208" cy="94" r="1.5" stroke="currentColor" strokeWidth="1" fill="none" />
                    <circle cx="208" cy="104" r="1.5" stroke="currentColor" strokeWidth="1" fill="none" />
                    <circle cx="208" cy="114" r="1.5" stroke="currentColor" strokeWidth="1" fill="none" />
                    {/* pocket */}
                    <rect
                      x="192"
                      y="100"
                      width="12"
                      height="8"
                      rx="0"
                      stroke="currentColor"
                      strokeWidth="0.8"
                      fill="none"
                    />
                  </g>

                  {/* Label tags */}
                  <rect
                    x="68"
                    y="148"
                    width="8"
                    height="12"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    fill="none"
                    className="text-foreground/25"
                  />
                  <line
                    x1="72"
                    y1="123"
                    x2="72"
                    y2="148"
                    stroke="currentColor"
                    strokeWidth="0.6"
                    strokeDasharray="2 2"
                    className="text-foreground/20"
                  />

                  {/* Ground line */}
                  <line
                    x1="20"
                    y1="190"
                    x2="260"
                    y2="190"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    strokeOpacity="0.15"
                    className="text-foreground"
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center gap-4 p-8 lg:p-10">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-block px-2 py-0.5 text-xs font-medium uppercase tracking-wider ${categoryColors["Product Launch"]}`}
                  >
                    Product Launch
                  </span>
                  <time
                    dateTime="2025-03-15"
                    className="text-sm text-muted-foreground"
                  >
                    March 15, 2025
                  </time>
                </div>
                <h2 className="font-heading text-3xl font-light leading-snug text-foreground group-hover:text-primary transition-colors">
                  Introducing Our Spring 2025 Sustainable Softgoods Collection
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  Our Spring 2025 softgoods range sets a new benchmark for
                  eco-conscious branded merchandise, featuring GOTS-certified
                  organic cotton, recycled polyester blends, and plant-based
                  dyes. Every piece in the collection ships in compostable
                  poly-bags and is compliant with both US CPSC and EU REACH
                  standards.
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
                    <span
                      className={`inline-block px-2 py-0.5 text-xs font-medium uppercase tracking-wider ${categoryColors[article.category] ?? "bg-primary/10 text-primary"}`}
                    >
                      {article.category}
                    </span>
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
