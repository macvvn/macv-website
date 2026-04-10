import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"

export const metadata: Metadata = {
  title: "News & Updates | MACV",
  description: "Industry insights, product launches, and company news from MACV — your merchandise partner across US & EU markets.",
  alternates: { canonical: "/news" },
  openGraph: {
    title: "News & Updates | MACV",
    description: "Industry insights, product launches, and company news from MACV — your merchandise partner across US & EU markets.",
    url: "/news",
    type: "website",
  },
}

const articles = [
  {
    date: "Feb 10, 2026",
    isoDate: "2026-02-10",
    category: "Compliance",
    title: "EU Textile Regulations 2026: What Brands Need to Know",
    excerpt:
      "The EU's updated textile labelling and sustainability directives are now in force. We break down what the changes mean for brands selling into European markets.",
    slug: "eu-textile-regulations-2026",
    image: "/europ-policy.jpg",
  },
  {
    date: "Jan 22, 2026",
    isoDate: "2026-01-22",
    category: "Trends",
    title: "5 Trending Merchandise Items for 2026",
    excerpt:
      "From custom drinkware to biodegradable packaging inserts, these are the product categories generating the most demand from brands in our portfolio this year.",
    slug: "trending-merchandise-2026",
    image: "/eco-serve.jpg",
  },
  {
    date: "Nov 20, 2024",
    isoDate: "2024-11-20",
    category: "Sustainability",
    title: "Bamboo Products: The Eco Alternative Your Brand Needs",
    excerpt:
      "Bamboo drinkware, stationery, and packaging are fast becoming the go-to choice for brands with sustainability commitments. We explore the options, certifications, and cost considerations.",
    slug: "bamboo-products-eco-alternative",
    image: "/bamboo-merchandise.webp",
  },
]


export default function NewsPage() {
  return (
    <main className="bg-background text-foreground">
      {/* ── Page Header ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden mt-[100px]">
        <div className="absolute inset-0">
          <Image
            src="/macv-news.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-background/70" />
        </div>
        <div className="relative z-10 px-6 py-16 md:px-16 lg:px-24 flex flex-col items-center text-center">
          <div className="mx-auto max-w-5xl">
            <h1 className="font-heading text-6xl font-light leading-tight tracking-tight text-foreground">
              News &amp; Updates
            </h1>
            <p className="mt-6 max-w-xl mx-auto text-lg text-foreground">
              Stay in the loop with our latest updates, industry trends, and behind-the-scenes news from the MACV team.
            </p>
          </div>
        </div>
      </section>

      {/* ── Featured Article ──────────────────────────────────────────── */}
      <section className="px-6 pt-16 pb-16 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/news/trending-merchandise-2026"
            className="group block border border-border bg-card transition-colors hover:border-primary/40"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Illustration */}
              <div className="relative min-h-[260px] border-b border-border lg:border-b-0 lg:border-r overflow-hidden">
                <Image
                  src="/eco-serve.jpg"
                  alt="5 Trending Merchandise Items for 2026"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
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
                {/* Thumbnail */}
                <div className="relative h-40 w-full bg-muted/50 overflow-hidden">
                  {article.image && (
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-center"
                    />
                  )}
                </div>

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
