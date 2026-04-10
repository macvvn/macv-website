import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import {
  products,
  softgoodsSubcategories,
  hardgoodsSubcategories,
} from "@/lib/products"
import type { Product } from "@/lib/products"

export const metadata: Metadata = {
  title: "Products | MACV Custom Merchandise",
  description: "Browse our full catalog of custom soft goods and hard goods — apparel, bags, headwear, wooden décor, packaging, and more. Low MOQ for US & EU brands.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products | MACV Custom Merchandise",
    description: "Browse our full catalog of custom soft goods and hard goods — apparel, bags, headwear, wooden décor, packaging, and more. Low MOQ for US & EU brands.",
    url: "/products",
    type: "website",
  },
}

// ─── Sketch SVG helpers ────────────────────────────────────────────────────────

function ApparelSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <path d="M20 20 L10 35 L25 40 L25 80 L75 80 L75 40 L90 35 L80 20 Q65 15 60 25 Q50 35 40 25 Q35 15 20 20Z" />
      <line x1="25" y1="52" x2="75" y2="52" strokeWidth="0.6" strokeDasharray="3 3" />
    </svg>
  )
}

function BagSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="20" y="35" width="60" height="50" rx="2" />
      <path d="M35 35 Q35 18 50 18 Q65 18 65 35" />
      <line x1="20" y1="52" x2="80" y2="52" strokeWidth="0.6" />
      <line x1="50" y1="52" x2="50" y2="85" strokeWidth="0.6" />
    </svg>
  )
}

function HeadwearSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <path d="M15 55 Q15 30 50 30 Q85 30 85 55" />
      <rect x="10" y="55" width="80" height="8" rx="4" />
      <path d="M50 30 L50 20" />
      <circle cx="50" cy="18" r="3" />
      <line x1="20" y1="50" x2="80" y2="50" strokeWidth="0.6" strokeDasharray="2 2" />
    </svg>
  )
}

function BackpackSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="25" y="20" width="50" height="65" rx="8" />
      <path d="M35 20 Q35 10 50 10 Q65 10 65 20" />
      <rect x="33" y="35" width="34" height="22" rx="2" />
      <line x1="50" y1="57" x2="50" y2="85" strokeWidth="0.6" />
      <line x1="25" y1="30" x2="18" y2="75" strokeWidth="0.8" />
      <line x1="75" y1="30" x2="82" y2="75" strokeWidth="0.8" />
    </svg>
  )
}

function WoodenSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="15" y="25" width="70" height="50" rx="2" />
      <path d="M15 38 Q30 35 45 38 Q60 41 75 38 Q83 36 85 38" strokeWidth="0.8" />
      <path d="M15 50 Q28 47 42 50 Q58 53 72 50 Q80 48 85 50" strokeWidth="0.8" />
      <path d="M15 62 Q32 59 48 62 Q62 65 75 62 Q81 60 85 62" strokeWidth="0.8" />
    </svg>
  )
}

function PaperSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="25" y="15" width="50" height="65" rx="1" />
      <rect x="20" y="22" width="50" height="65" rx="1" />
      <rect x="15" y="29" width="50" height="65" rx="1" />
      <line x1="23" y1="45" x2="55" y2="45" strokeWidth="0.7" />
      <line x1="23" y1="53" x2="55" y2="53" strokeWidth="0.7" />
      <line x1="23" y1="61" x2="45" y2="61" strokeWidth="0.7" />
    </svg>
  )
}

function BeanieSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <path d="M20 65 Q20 30 50 25 Q80 30 80 65" />
      <rect x="18" y="65" width="64" height="12" rx="2" />
      <circle cx="50" cy="22" r="6" />
      <path d="M25 50 Q37 46 50 50 Q63 54 75 50" strokeWidth="0.8" />
    </svg>
  )
}

function ScarfSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="30" y="10" width="20" height="80" rx="3" />
      <line x1="35" y1="20" x2="45" y2="20" strokeWidth="0.7" />
      <line x1="35" y1="27" x2="45" y2="27" strokeWidth="0.7" />
      <line x1="35" y1="34" x2="45" y2="34" strokeWidth="0.7" />
      <line x1="35" y1="41" x2="45" y2="41" strokeWidth="0.7" />
      <line x1="35" y1="48" x2="45" y2="48" strokeWidth="0.7" />
      <line x1="30" y1="80" x2="30" y2="90" strokeWidth="0.8" />
      <line x1="33" y1="80" x2="33" y2="92" strokeWidth="0.8" />
      <line x1="36" y1="80" x2="36" y2="91" strokeWidth="0.8" />
      <line x1="39" y1="80" x2="39" y2="93" strokeWidth="0.8" />
      <line x1="42" y1="80" x2="42" y2="91" strokeWidth="0.8" />
      <line x1="45" y1="80" x2="45" y2="92" strokeWidth="0.8" />
      <line x1="48" y1="80" x2="48" y2="90" strokeWidth="0.8" />
      <line x1="50" y1="80" x2="50" y2="91" strokeWidth="0.8" />
    </svg>
  )
}

function TowelSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="15" y="20" width="70" height="55" rx="2" />
      <rect x="15" y="20" width="70" height="10" rx="2" />
      <line x1="20" y1="40" x2="80" y2="40" strokeWidth="0.6" />
      <line x1="20" y1="50" x2="80" y2="50" strokeWidth="0.6" />
      <line x1="20" y1="60" x2="80" y2="60" strokeWidth="0.6" />
      <line x1="30" y1="30" x2="70" y2="30" strokeWidth="0.5" strokeDasharray="2 2" />
    </svg>
  )
}

function UmbrellaSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <path d="M10 50 Q10 20 50 18 Q90 20 90 50Z" />
      <line x1="50" y1="50" x2="50" y2="85" />
      <path d="M50 85 Q50 92 44 92 Q38 92 38 86" />
      <line x1="30" y1="50" x2="30" y2="18" strokeWidth="0.6" strokeDasharray="3 3" />
      <line x1="50" y1="50" x2="50" y2="18" strokeWidth="0.6" strokeDasharray="3 3" />
      <line x1="70" y1="50" x2="70" y2="18" strokeWidth="0.6" strokeDasharray="3 3" />
    </svg>
  )
}

function PlushSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <circle cx="50" cy="38" r="20" />
      <ellipse cx="50" cy="68" rx="22" ry="18" />
      <circle cx="38" cy="20" r="8" />
      <circle cx="62" cy="20" r="8" />
      <circle cx="43" cy="35" r="2.5" />
      <circle cx="57" cy="35" r="2.5" />
      <path d="M44 43 Q50 48 56 43" />
    </svg>
  )
}

function PetSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <ellipse cx="50" cy="55" rx="28" ry="22" />
      <circle cx="50" cy="32" r="14" />
      <ellipse cx="35" cy="22" rx="7" ry="5" />
      <ellipse cx="65" cy="22" rx="7" ry="5" />
      <circle cx="44" cy="30" r="2" />
      <circle cx="56" cy="30" r="2" />
      <ellipse cx="50" cy="36" rx="4" ry="2.5" />
      <line x1="30" y1="65" x2="22" y2="82" />
      <line x1="40" y1="70" x2="35" y2="88" />
      <line x1="60" y1="70" x2="65" y2="88" />
      <line x1="70" y1="65" x2="78" y2="82" />
    </svg>
  )
}

function PenSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="42" y="12" width="16" height="68" rx="3" />
      <path d="M42 80 L50 92 L58 80Z" />
      <rect x="42" y="12" width="16" height="10" rx="3" />
      <line x1="42" y1="28" x2="58" y2="28" strokeWidth="0.6" />
      <line x1="42" y1="35" x2="58" y2="35" strokeWidth="0.6" />
      <circle cx="50" cy="88" r="1.5" />
    </svg>
  )
}

function PatchSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="20" y="30" width="60" height="40" rx="4" />
      <rect x="25" y="35" width="50" height="30" rx="2" strokeWidth="0.6" strokeDasharray="2 2" />
      <line x1="35" y1="50" x2="65" y2="50" />
      <line x1="40" y1="43" x2="40" y2="57" />
      <line x1="60" y1="43" x2="60" y2="57" />
    </svg>
  )
}

function PillowSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="12" y="28" width="76" height="44" rx="10" />
      <rect x="18" y="34" width="64" height="32" rx="6" strokeWidth="0.6" strokeDasharray="3 2" />
      <path d="M12 50 Q50 40 88 50" strokeWidth="0.6" />
    </svg>
  )
}

function SocksSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <path d="M35 10 L35 58 Q35 78 55 80 Q75 82 78 65 Q80 55 70 52 L65 50 L65 10Z" />
      <line x1="35" y1="20" x2="65" y2="20" strokeWidth="0.7" />
      <line x1="35" y1="27" x2="65" y2="27" strokeWidth="0.4" />
      <line x1="35" y1="34" x2="65" y2="34" strokeWidth="0.4" />
    </svg>
  )
}

function HoodieSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      {/* Body */}
      <path d="M20 22 L10 35 L25 40 L25 80 L75 80 L75 40 L90 35 L80 22 Q65 16 60 26 Q50 34 40 26 Q35 16 20 22Z" />
      {/* Hood */}
      <path d="M40 26 Q38 18 50 14 Q62 18 60 26" strokeWidth="1.1" />
      {/* Front zipper */}
      <line x1="50" y1="26" x2="50" y2="80" strokeWidth="0.9" />
      {/* Pocket */}
      <path d="M32 58 L32 72 L68 72 L68 58" strokeWidth="0.8" />
      {/* Cuffs */}
      <line x1="25" y1="74" x2="75" y2="74" strokeWidth="0.7" strokeDasharray="3 2" />
      {/* Hood stitching */}
      <path d="M42 26 Q50 20 58 26" strokeWidth="0.6" strokeDasharray="2 2" />
    </svg>
  )
}

function PoloSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      {/* Body */}
      <path d="M20 20 L10 35 L25 40 L25 80 L75 80 L75 40 L90 35 L80 20 Q68 16 65 22 L58 27 Q50 32 42 27 L35 22 Q32 16 20 20Z" />
      {/* Collar */}
      <path d="M42 27 L40 20 L50 25 L60 20 L58 27" strokeWidth="1" />
      <path d="M43 27 L42 33 L50 30 L58 33 L57 27" strokeWidth="0.8" />
      {/* Placket + buttons */}
      <line x1="50" y1="30" x2="50" y2="52" strokeWidth="0.8" />
      <circle cx="50" cy="36" r="1.5" strokeWidth="0.7" />
      <circle cx="50" cy="43" r="1.5" strokeWidth="0.7" />
      {/* Hem */}
      <line x1="25" y1="73" x2="75" y2="73" strokeWidth="0.6" strokeDasharray="3 2" />
    </svg>
  )
}

function DefaultSketch() {
  return (
    <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-full h-full opacity-60">
      <rect x="20" y="20" width="60" height="60" rx="2" />
      <line x1="35" y1="20" x2="35" y2="80" strokeWidth="0.5" />
      <line x1="50" y1="20" x2="50" y2="80" strokeWidth="0.5" />
      <line x1="65" y1="20" x2="65" y2="80" strokeWidth="0.5" />
      <line x1="20" y1="35" x2="80" y2="35" strokeWidth="0.5" />
      <line x1="20" y1="50" x2="80" y2="50" strokeWidth="0.5" />
      <line x1="20" y1="65" x2="80" y2="65" strokeWidth="0.5" />
    </svg>
  )
}

function ProductSketch({ subcategory, slug }: { subcategory: string; slug: string }) {
  if (slug === "polo") return <PoloSketch />
  if (slug === "hoodie") return <HoodieSketch />
  const sub = subcategory.toLowerCase()
  if (sub === "apparel") return <ApparelSketch />
  if (sub === "bag") return <BagSketch />
  if (sub === "headwear") return <HeadwearSketch />
  if (sub === "backpack") return <BackpackSketch />
  if (sub === "wooden décor" || sub === "bamboo") return <WoodenSketch />
  if (sub === "paper") return <PaperSketch />
  if (sub === "beanie") return <BeanieSketch />
  if (sub === "scarf") return <ScarfSketch />
  if (sub === "towels") return <TowelSketch />
  if (sub === "umbrella") return <UmbrellaSketch />
  if (sub === "plush toy") return <PlushSketch />
  if (sub === "pet product") return <PetSketch />
  if (sub === "pen") return <PenSketch />
  if (sub === "woven patch" || sub === "embroidery patch") return <PatchSketch />
  if (sub === "pillow case") return <PillowSketch />
  if (sub === "socks") return <SocksSketch />
  if (sub === "rain coat") return <ApparelSketch />
  return <DefaultSketch />
}

// ─── Product Card ──────────────────────────────────────────────────────────────

function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.category}/${product.slug}`}
      className="group flex flex-col border border-border bg-card hover:border-foreground/30 transition-colors duration-200"
    >
      <div className="relative aspect-square border-b border-border bg-background overflow-hidden">
        {product.image ? (
          <>
            {/* Primary image */}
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
            {/* Secondary image on hover */}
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
          <div className="w-full h-full flex items-center justify-center p-6">
            <div className="w-full h-full max-w-[140px] max-h-[140px] text-foreground/50 group-hover:text-foreground/70 transition-colors">
              <ProductSketch subcategory={product.subcategory} slug={product.slug} />
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2 p-5">
        <span className="text-xs uppercase tracking-wider text-muted-foreground font-sans">
          {product.subcategory}
        </span>
        <h3 className="font-heading text-xl font-light text-foreground leading-tight">
          {product.name}
        </h3>
        <p className="text-xs text-muted-foreground font-sans">
          Low MOQ
        </p>
        <span className="mt-2 inline-flex items-center gap-1 text-sm text-primary font-sans group-hover:gap-2 transition-all">
          View Details
          <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; sub?: string }>
}) {
  const { cat, sub } = await searchParams

  // Filter products
  let filtered = products
  if (cat === "softgoods") {
    filtered = products.filter((p) => p.category === "softgoods")
  } else if (cat === "hardgoods") {
    filtered = products.filter((p) => p.category === "hardgoods")
  }
  if (sub) {
    filtered = filtered.filter(
      (p) => p.subcategory.toLowerCase() === decodeURIComponent(sub).toLowerCase()
    )
  }

  // Sidebar subcategories
  const showSoftSubs = !cat || cat === "softgoods"
  const showHardSubs = !cat || cat === "hardgoods"

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="border-b border-border">
        {/* Banner */}
        <div className="relative overflow-hidden mt-[100px]">
          <div className="absolute inset-0">
            <Image
              src="/macvvietnam-our-products.png"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority
              aria-hidden="true"
            />
            <div className="absolute inset-0 bg-background/40" />
          </div>
          <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-8 flex flex-col items-center text-center">
            <h1 className="font-heading text-6xl font-light text-foreground leading-none mb-4">
              Our Products
            </h1>
            <p className="text-base text-foreground font-sans leading-relaxed max-w-2xl">
              Custom-manufactured soft goods and hard goods for brand merchandise programs.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-0 border-b border-border">
            {[
              { label: "All", cat: null, href: "/products" },
              { label: "Soft goods", cat: "softgoods", href: "/products?cat=softgoods" },
              { label: "Hard goods", cat: "hardgoods", href: "/products?cat=hardgoods" },
            ].map(({ label, cat: tabCat, href }) => {
              const isActive =
                tabCat === null ? !cat : cat === tabCat
              return (
                <Link
                  key={label}
                  href={href}
                  className={[
                    "relative px-6 py-4 text-sm font-sans tracking-wider uppercase transition-colors",
                    isActive
                      ? "text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary"
                      : "text-muted-foreground hover:text-foreground",
                  ].join(" ")}
                >
                  {label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* Body: Sidebar + Grid */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex gap-10">
          {/* Sidebar */}
          <aside className="hidden lg:block w-52 shrink-0">
            <nav className="sticky top-8 flex flex-col gap-6">
              {showSoftSubs && (
                <div>
                  {!cat && (
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans mb-3">
                      Soft goods
                    </p>
                  )}
                  <ul className="flex flex-col gap-0.5">
                    {softgoodsSubcategories.map((s) => {
                      const isActive =
                        sub && decodeURIComponent(sub).toLowerCase() === s.toLowerCase()
                      return (
                        <li key={s}>
                          <Link
                            href={`/products?cat=softgoods&sub=${encodeURIComponent(s)}`}
                            className={[
                              "block px-3 py-1.5 text-sm font-sans border-l-2 transition-colors",
                              isActive
                                ? "border-primary text-foreground font-medium"
                                : "border-transparent text-muted-foreground hover:text-foreground hover:border-foreground/30",
                            ].join(" ")}
                          >
                            {s}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
              {showHardSubs && (
                <div>
                  {!cat && (
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans mb-3">
                      Hard goods
                    </p>
                  )}
                  <ul className="flex flex-col gap-0.5">
                    {hardgoodsSubcategories.map((s) => {
                      const isActive =
                        sub && decodeURIComponent(sub).toLowerCase() === s.toLowerCase()
                      return (
                        <li key={s}>
                          <Link
                            href={`/products?cat=hardgoods&sub=${encodeURIComponent(s)}`}
                            className={[
                              "block px-3 py-1.5 text-sm font-sans border-l-2 transition-colors",
                              isActive
                                ? "border-primary text-foreground font-medium"
                                : "border-transparent text-muted-foreground hover:text-foreground hover:border-foreground/30",
                            ].join(" ")}
                          >
                            {s}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
            </nav>
          </aside>

          {/* Product Grid */}
          <main className="flex-1 min-w-0">
            {/* Mobile subcategory filter (scrollable row) */}
            <div className="lg:hidden mb-6 -mx-6 px-6">
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
                {(cat === "hardgoods" ? hardgoodsSubcategories : softgoodsSubcategories).map((s) => {
                  const isActive =
                    sub && decodeURIComponent(sub).toLowerCase() === s.toLowerCase()
                  return (
                    <Link
                      key={s}
                      href={`/products?cat=${cat || "softgoods"}&sub=${encodeURIComponent(s)}`}
                      className={[
                        "shrink-0 px-3 py-1 text-xs font-sans border whitespace-nowrap transition-colors",
                        isActive
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-muted-foreground hover:text-foreground",
                      ].join(" ")}
                    >
                      {s}
                    </Link>
                  )
                })}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-start gap-3 py-16">
                <div className="h-px w-8 bg-primary" />
                <p className="font-heading text-2xl font-light text-foreground">No products found</p>
                <p className="text-sm text-muted-foreground font-sans">
                  Try adjusting your filters or{" "}
                  <Link href="/products" className="text-primary underline underline-offset-4">
                    view all products
                  </Link>
                  .
                </p>
              </div>
            ) : (
              <>
                <p className="text-sm text-muted-foreground font-sans mb-6">
                  {filtered.length} product{filtered.length !== 1 ? "s" : ""}
                  {sub ? ` in ${decodeURIComponent(sub)}` : cat ? ` in ${cat.charAt(0).toUpperCase() + cat.slice(1)}` : ""}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filtered.map((product) => (
                    <div key={product.id}>
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
