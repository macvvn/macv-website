import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import { products, getProductBySlug } from "@/lib/products"
import type { Product } from "@/lib/products"
import QuoteForm from "@/components/quote-form"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

// ─── Static params ─────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }))
}

// ─── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: "Product Not Found" }
  return {
    title: `${product.name} — MACV`,
    description: product.description.slice(0, 160),
  }
}

// ─── Sketch SVGs (large, detailed) ────────────────────────────────────────────

function ApparelSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <path d="M60 60 L30 105 L75 120 L75 240 L225 240 L225 120 L270 105 L240 60 Q195 45 180 75 Q150 105 120 75 Q105 45 60 60Z" />
      <line x1="75" y1="155" x2="225" y2="155" strokeWidth="0.8" strokeDasharray="6 4" />
      <line x1="75" y1="190" x2="225" y2="190" strokeWidth="0.8" strokeDasharray="6 4" />
      <path d="M120 75 Q135 90 150 90 Q165 90 180 75" strokeWidth="0.8" />
      <path d="M60 60 Q75 55 90 58" strokeWidth="0.6" />
      <path d="M240 60 Q255 55 270 60" strokeWidth="0.6" />
      <line x1="75" y1="120" x2="75" y2="240" strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="225" y1="120" x2="225" y2="240" strokeWidth="0.5" strokeDasharray="3 3" />
    </svg>
  )
}

function BagSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="60" y="105" width="180" height="150" rx="4" />
      <path d="M105 105 Q105 54 150 54 Q195 54 195 105" />
      <line x1="60" y1="156" x2="240" y2="156" strokeWidth="0.8" />
      <line x1="150" y1="156" x2="150" y2="255" strokeWidth="0.8" />
      <rect x="115" y="120" width="70" height="24" rx="12" strokeWidth="0.8" />
      <line x1="60" y1="105" x2="240" y2="105" strokeWidth="0.5" strokeDasharray="4 3" />
      <path d="M75 255 L75 262" strokeWidth="0.8" />
      <path d="M225 255 L225 262" strokeWidth="0.8" />
    </svg>
  )
}

function HeadwearSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <path d="M45 165 Q45 90 150 90 Q255 90 255 165" />
      <rect x="30" y="165" width="240" height="24" rx="12" />
      <path d="M150 90 L150 60" />
      <circle cx="150" cy="54" r="9" />
      <line x1="60" y1="150" x2="240" y2="150" strokeWidth="0.6" strokeDasharray="6 4" />
      <line x1="54" y1="120" x2="246" y2="120" strokeWidth="0.6" strokeDasharray="4 3" />
      <path d="M90 90 Q90 105 90 120" strokeWidth="0.5" />
      <path d="M210 90 Q210 105 210 120" strokeWidth="0.5" />
    </svg>
  )
}

function BackpackSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="75" y="60" width="150" height="195" rx="24" />
      <path d="M105 60 Q105 30 150 30 Q195 30 195 60" />
      <rect x="99" y="105" width="102" height="66" rx="4" />
      <line x1="150" y1="171" x2="150" y2="255" strokeWidth="0.8" />
      <line x1="75" y1="90" x2="54" y2="225" strokeWidth="1" />
      <line x1="225" y1="90" x2="246" y2="225" strokeWidth="1" />
      <line x1="54" y1="225" x2="75" y2="255" strokeWidth="1" />
      <line x1="246" y1="225" x2="225" y2="255" strokeWidth="1" />
      <circle cx="186" cy="138" r="5" strokeWidth="0.8" />
      <line x1="99" y1="138" x2="181" y2="138" strokeWidth="0.6" />
    </svg>
  )
}

function WoodenSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="45" y="75" width="210" height="150" rx="4" />
      <path d="M45 114 Q90 105 135 114 Q180 123 225 114 Q249 108 255 114" strokeWidth="1" />
      <path d="M45 150 Q84 141 126 150 Q174 159 216 150 Q240 144 255 150" strokeWidth="1" />
      <path d="M45 186 Q96 177 144 186 Q186 195 225 186 Q243 180 255 186" strokeWidth="1" />
      <line x1="90" y1="75" x2="85" y2="225" strokeWidth="0.6" strokeDasharray="3 4" />
      <line x1="165" y1="75" x2="162" y2="225" strokeWidth="0.6" strokeDasharray="3 4" />
      <line x1="210" y1="75" x2="212" y2="225" strokeWidth="0.6" strokeDasharray="3 4" />
    </svg>
  )
}

function PaperSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="75" y="45" width="150" height="195" rx="3" />
      <rect x="60" y="66" width="150" height="195" rx="3" />
      <rect x="45" y="87" width="150" height="195" rx="3" />
      <line x1="69" y1="135" x2="165" y2="135" strokeWidth="1" />
      <line x1="69" y1="153" x2="165" y2="153" strokeWidth="1" />
      <line x1="69" y1="171" x2="165" y2="171" strokeWidth="1" />
      <line x1="69" y1="189" x2="135" y2="189" strokeWidth="1" />
      <line x1="69" y1="117" x2="165" y2="117" strokeWidth="0.6" strokeDasharray="3 3" />
    </svg>
  )
}

function BeanieSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <path d="M60 195 Q60 90 150 75 Q240 90 240 195" />
      <rect x="54" y="195" width="192" height="36" rx="6" />
      <circle cx="150" cy="66" r="18" />
      <path d="M75 150 Q111 138 150 150 Q189 162 225 150" strokeWidth="1" />
      <path d="M66 180 Q108 168 150 180 Q192 192 234 180" strokeWidth="0.8" />
      <path d="M90 120 Q120 111 150 120 Q180 129 210 120" strokeWidth="0.6" />
    </svg>
  )
}

function ScarfSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="90" y="30" width="60" height="200" rx="8" />
      <line x1="99" y1="60" x2="141" y2="60" strokeWidth="1" />
      <line x1="99" y1="78" x2="141" y2="78" strokeWidth="1" />
      <line x1="99" y1="96" x2="141" y2="96" strokeWidth="1" />
      <line x1="99" y1="114" x2="141" y2="114" strokeWidth="1" />
      <line x1="99" y1="132" x2="141" y2="132" strokeWidth="1" />
      <line x1="99" y1="150" x2="141" y2="150" strokeWidth="1" />
      {[90, 99, 108, 117, 126, 135, 141, 150].map((x, i) => (
        <line key={i} x1={x} y1="230" x2={x - 3 + (i % 3)} y2="270" strokeWidth="0.9" />
      ))}
    </svg>
  )
}

function TowelSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="45" y="60" width="210" height="165" rx="4" />
      <rect x="45" y="60" width="210" height="30" rx="4" />
      <line x1="60" y1="120" x2="240" y2="120" strokeWidth="0.8" />
      <line x1="60" y1="150" x2="240" y2="150" strokeWidth="0.8" />
      <line x1="60" y1="180" x2="240" y2="180" strokeWidth="0.8" />
      <line x1="90" y1="90" x2="210" y2="90" strokeWidth="0.5" strokeDasharray="4 3" />
      <line x1="60" y1="210" x2="240" y2="210" strokeWidth="0.6" strokeDasharray="3 3" />
    </svg>
  )
}

function UmbrellaSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <path d="M30 150 Q30 60 150 54 Q270 60 270 150Z" />
      <line x1="150" y1="150" x2="150" y2="255" />
      <path d="M150 255 Q150 276 132 276 Q114 276 114 258" />
      <line x1="90" y1="150" x2="90" y2="54" strokeWidth="0.7" strokeDasharray="6 4" />
      <line x1="150" y1="150" x2="150" y2="54" strokeWidth="0.7" strokeDasharray="6 4" />
      <line x1="210" y1="150" x2="210" y2="54" strokeWidth="0.7" strokeDasharray="6 4" />
      <line x1="60" y1="150" x2="60" y2="87" strokeWidth="0.5" strokeDasharray="4 4" />
      <line x1="240" y1="150" x2="240" y2="87" strokeWidth="0.5" strokeDasharray="4 4" />
    </svg>
  )
}

function PlushSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <circle cx="150" cy="114" r="60" />
      <ellipse cx="150" cy="204" rx="66" ry="54" />
      <circle cx="114" cy="60" r="24" />
      <circle cx="186" cy="60" r="24" />
      <circle cx="129" cy="105" r="7.5" />
      <circle cx="171" cy="105" r="7.5" />
      <path d="M132 129 Q150 144 168 129" />
      <ellipse cx="150" cy="120" rx="6" ry="4" />
      <line x1="108" y1="258" x2="96" y2="282" strokeWidth="1" />
      <line x1="138" y1="258" x2="132" y2="282" strokeWidth="1" />
      <line x1="162" y1="258" x2="168" y2="282" strokeWidth="1" />
      <line x1="192" y1="258" x2="204" y2="282" strokeWidth="1" />
    </svg>
  )
}

function PetSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <ellipse cx="150" cy="165" rx="84" ry="66" />
      <circle cx="150" cy="96" r="42" />
      <ellipse cx="105" cy="66" rx="21" ry="15" />
      <ellipse cx="195" cy="66" rx="21" ry="15" />
      <circle cx="132" cy="90" r="6" />
      <circle cx="168" cy="90" r="6" />
      <ellipse cx="150" cy="108" rx="12" ry="7.5" />
      <line x1="90" y1="195" x2="66" y2="246" strokeWidth="1" />
      <line x1="120" y1="210" x2="105" y2="264" strokeWidth="1" />
      <line x1="180" y1="210" x2="195" y2="264" strokeWidth="1" />
      <line x1="210" y1="195" x2="234" y2="246" strokeWidth="1" />
    </svg>
  )
}

function PenSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="126" y="36" width="48" height="204" rx="9" />
      <path d="M126 240 L150 276 L174 240Z" />
      <rect x="126" y="36" width="48" height="30" rx="9" />
      <line x1="126" y1="84" x2="174" y2="84" strokeWidth="0.8" />
      <line x1="126" y1="105" x2="174" y2="105" strokeWidth="0.6" />
      <line x1="126" y1="126" x2="174" y2="126" strokeWidth="0.6" />
      <line x1="126" y1="147" x2="174" y2="147" strokeWidth="0.6" />
      <circle cx="150" cy="264" r="4.5" />
    </svg>
  )
}

function PatchSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="60" y="90" width="180" height="120" rx="12" />
      <rect x="75" y="105" width="150" height="90" rx="6" strokeWidth="0.8" strokeDasharray="4 3" />
      <line x1="105" y1="150" x2="195" y2="150" strokeWidth="1.2" />
      <line x1="120" y1="129" x2="120" y2="171" strokeWidth="1.2" />
      <line x1="180" y1="129" x2="180" y2="171" strokeWidth="1.2" />
      <circle cx="150" cy="150" r="18" strokeWidth="0.8" />
    </svg>
  )
}

function PillowSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="36" y="84" width="228" height="132" rx="30" />
      <rect x="54" y="102" width="192" height="96" rx="18" strokeWidth="0.8" strokeDasharray="5 3" />
      <path d="M36 150 Q150 120 264 150" strokeWidth="0.8" />
      <path d="M36 150 Q150 180 264 150" strokeWidth="0.6" strokeDasharray="4 3" />
    </svg>
  )
}

function SocksSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <path d="M105 30 L105 174 Q105 234 165 240 Q225 246 234 195 Q240 165 210 156 L195 150 L195 30Z" />
      <line x1="105" y1="60" x2="195" y2="60" strokeWidth="1" />
      <line x1="105" y1="81" x2="195" y2="81" strokeWidth="0.6" />
      <line x1="105" y1="102" x2="195" y2="102" strokeWidth="0.6" />
      <line x1="105" y1="123" x2="195" y2="123" strokeWidth="0.6" />
      <line x1="105" y1="144" x2="195" y2="144" strokeWidth="0.6" />
    </svg>
  )
}

function RainCoatSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <path d="M60 60 L30 105 L75 120 L75 240 L225 240 L225 120 L270 105 L240 60 Q195 45 180 75 Q150 105 120 75 Q105 45 60 60Z" />
      <path d="M150 60 L150 240" strokeWidth="0.8" strokeDasharray="5 3" />
      <circle cx="150" cy="45" r="12" />
      <path d="M138 45 Q138 33 150 30 Q162 33 162 45" strokeWidth="0.8" />
      <line x1="75" y1="155" x2="225" y2="155" strokeWidth="0.6" strokeDasharray="4 3" />
    </svg>
  )
}

function HoodieSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      {/* Body */}
      <path d="M60 66 L30 105 L75 120 L75 240 L225 240 L225 120 L270 105 L240 66 Q195 48 180 78 Q150 102 120 78 Q105 48 60 66Z" />
      {/* Sleeves */}
      <path d="M60 66 L30 105 L75 120 L75 96 Z" />
      <path d="M240 66 L270 105 L225 120 L225 96 Z" />
      {/* Hood */}
      <path d="M120 78 Q114 54 150 42 Q186 54 180 78" strokeWidth="1.3" />
      <path d="M126 78 Q122 62 150 52 Q178 62 174 78" strokeWidth="0.8" strokeDasharray="4 3" />
      {/* Front zipper */}
      <line x1="150" y1="78" x2="150" y2="240" strokeWidth="1.1" />
      {/* Kangaroo pocket */}
      <path d="M96 174 L96 210 L204 210 L204 174" strokeWidth="1" />
      <line x1="150" y1="174" x2="150" y2="210" strokeWidth="0.7" />
      {/* Hem rib */}
      <line x1="75" y1="225" x2="225" y2="225" strokeWidth="0.9" strokeDasharray="5 3" />
      {/* Cuff lines */}
      <line x1="30" y1="100" x2="30" y2="108" strokeWidth="1" />
      <line x1="270" y1="100" x2="270" y2="108" strokeWidth="1" />
    </svg>
  )
}

function PoloSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      {/* Body */}
      <path d="M60 60 L30 105 L75 120 L75 240 L225 240 L225 120 L270 105 L240 60 Q210 50 195 65 L175 80 Q165 90 150 90 Q135 90 125 80 L105 65 Q90 50 60 60Z" />
      {/* Sleeves */}
      <path d="M60 60 L30 105 L75 120 L75 92 Z" />
      <path d="M240 60 L270 105 L225 120 L225 92 Z" />
      {/* Collar — polo collar detail */}
      <path d="M125 80 L120 60 L150 75 L180 60 L175 80" strokeWidth="1.2" />
      <path d="M130 80 L126 95 L150 88 L174 95 L170 80" strokeWidth="1" />
      {/* Placket buttons */}
      <line x1="150" y1="88" x2="150" y2="155" strokeWidth="1" />
      <circle cx="150" cy="105" r="3.5" strokeWidth="0.9" />
      <circle cx="150" cy="122" r="3.5" strokeWidth="0.9" />
      <circle cx="150" cy="139" r="3.5" strokeWidth="0.9" />
      {/* Side seams */}
      <line x1="75" y1="120" x2="75" y2="240" strokeWidth="0.5" strokeDasharray="4 3" />
      <line x1="225" y1="120" x2="225" y2="240" strokeWidth="0.5" strokeDasharray="4 3" />
      {/* Hem line */}
      <line x1="75" y1="225" x2="225" y2="225" strokeWidth="0.8" strokeDasharray="5 3" />
    </svg>
  )
}

function DefaultSketchLarge() {
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full opacity-70">
      <rect x="60" y="60" width="180" height="180" rx="4" />
      <line x1="105" y1="60" x2="105" y2="240" strokeWidth="0.6" />
      <line x1="150" y1="60" x2="150" y2="240" strokeWidth="0.6" />
      <line x1="195" y1="60" x2="195" y2="240" strokeWidth="0.6" />
      <line x1="60" y1="105" x2="240" y2="105" strokeWidth="0.6" />
      <line x1="60" y1="150" x2="240" y2="150" strokeWidth="0.6" />
      <line x1="60" y1="195" x2="240" y2="195" strokeWidth="0.6" />
    </svg>
  )
}

function ProductSketchLarge({ subcategory, slug }: { subcategory: string; slug: string }) {
  if (slug === "polo") return <PoloSketchLarge />
  if (slug === "hoodie") return <HoodieSketchLarge />
  const sub = subcategory.toLowerCase()
  if (sub === "apparel") return <ApparelSketchLarge />
  if (sub === "bag") return <BagSketchLarge />
  if (sub === "headwear") return <HeadwearSketchLarge />
  if (sub === "backpack") return <BackpackSketchLarge />
  if (sub === "wooden décor" || sub === "bamboo") return <WoodenSketchLarge />
  if (sub === "paper") return <PaperSketchLarge />
  if (sub === "beanie") return <BeanieSketchLarge />
  if (sub === "scarf") return <ScarfSketchLarge />
  if (sub === "towels") return <TowelSketchLarge />
  if (sub === "umbrella") return <UmbrellaSketchLarge />
  if (sub === "plush toy") return <PlushSketchLarge />
  if (sub === "pet product") return <PetSketchLarge />
  if (sub === "pen") return <PenSketchLarge />
  if (sub === "woven patch" || sub === "embroidery patch") return <PatchSketchLarge />
  if (sub === "pillow case") return <PillowSketchLarge />
  if (sub === "socks") return <SocksSketchLarge />
  if (sub === "rain coat") return <RainCoatSketchLarge />
  return <DefaultSketchLarge />
}

// ─── Related Product Card ──────────────────────────────────────────────────────

function RelatedCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.category}/${product.slug}`}
      className="group flex flex-col border border-border bg-card hover:border-foreground/30 transition-colors duration-200"
    >
      <div className="aspect-square bg-muted/30 border-b border-border p-5 flex items-center justify-center">
        <div className="w-full h-full max-w-[100px] max-h-[100px] text-foreground/45 group-hover:text-foreground/65 transition-colors">
          <ProductSketchLarge subcategory={product.subcategory} slug={product.slug} />
        </div>
      </div>
      <div className="p-4 flex flex-col gap-1.5">
        <span className="text-xs uppercase tracking-wider text-muted-foreground font-sans">
          {product.subcategory}
        </span>
        <h4 className="font-heading text-lg font-light text-foreground leading-snug">
          {product.name}
        </h4>
        <p className="text-xs text-muted-foreground font-sans">Low MOQ</p>
        <span className="mt-1 text-sm text-primary font-sans group-hover:underline underline-offset-4">
          View Details →
        </span>
      </div>
    </Link>
  )
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category, slug } = await params
  const product = getProductBySlug(slug)

  if (!product || product.category !== category) {
    notFound()
  }

  // Related products: same subcategory first, then same category, exclude self
  const sameSubcat = products.filter(
    (p) => p.subcategory === product.subcategory && p.id !== product.id
  )
  const sameCat = products.filter(
    (p) => p.category === product.category && p.subcategory !== product.subcategory && p.id !== product.id
  )
  const related = [...sameSubcat, ...sameCat].slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb bar */}
      <div className="border-b border-border bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-8">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/products">Products</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href={`/products?cat=${product.category}`}
                  className="capitalize"
                >
                  {product.category}
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{product.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Main two-column layout */}
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left column — Product Visual */}
          <div className="flex flex-col gap-8">
            {/* Sketch area */}
            <div className="aspect-square border border-border bg-muted/30 p-10 flex items-center justify-center">
              <div className="w-full h-full text-foreground/55">
                <ProductSketchLarge subcategory={product.subcategory} slug={product.slug} />
              </div>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans">
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="rounded-none text-xs font-sans px-2.5 py-1 h-auto"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Materials */}
            {product.materials.length > 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans">
                  Available Materials
                </p>
                <ul className="flex flex-col gap-1.5">
                  {product.materials.map((mat) => (
                    <li key={mat} className="flex items-center gap-2 text-sm font-sans text-foreground/80">
                      <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                      {mat}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right column — Product Info */}
          <div className="flex flex-col gap-8">
            {/* Category label */}
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-sans">
                {product.subcategory}
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Product name */}
            <h1 className="font-heading text-5xl font-light text-foreground leading-none">
              {product.name}
            </h1>

            {/* Description */}
            <p className="text-base text-muted-foreground font-sans leading-relaxed">
              {product.description}
            </p>

            {/* Specs table */}
            <div className="border border-border">
              <table className="w-full text-sm font-sans">
                <tbody>
                  <tr className="border-b border-border">
                    <td className="px-4 py-3 text-muted-foreground bg-muted/30 w-1/2 font-medium">
                      Minimum Order Qty
                    </td>
                    <td className="px-4 py-3 text-foreground">
                      Low MOQ — contact us for details
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-3 text-muted-foreground bg-muted/30 font-medium">
                      Lead Time
                    </td>
                    <td className="px-4 py-3 text-foreground">
                      {product.leadTime}
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="px-4 py-3 text-muted-foreground bg-muted/30 font-medium">
                      Category
                    </td>
                    <td className="px-4 py-3 text-foreground capitalize">
                      {product.category}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 text-muted-foreground bg-muted/30 font-medium">
                      Subcategory
                    </td>
                    <td className="px-4 py-3 text-foreground">
                      {product.subcategory}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <div className="h-1 w-6 bg-primary" />
              <div className="h-px flex-1 bg-border" />
            </div>

            {/* Quote form section */}
            <div className="flex flex-col gap-4">
              <div>
                <h2 className="font-heading text-2xl font-light text-foreground mb-2">
                  Request a Custom Quote
                </h2>
                <p className="text-sm text-muted-foreground font-sans">
                  Fill in your requirements below and our team will respond within 24 hours.
                </p>
              </div>
              <QuoteForm productName={product.name} />
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-border">
            <div className="flex items-end justify-between mb-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground font-sans mb-2">
                  You may also like
                </p>
                <h2 className="font-heading text-3xl font-light text-foreground">
                  Related Products
                </h2>
              </div>
              <Link
                href={`/products?cat=${product.category}`}
                className="text-sm font-sans text-primary hover:underline underline-offset-4 hidden sm:block"
              >
                View all {product.category} →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border border border-border">
              {related.map((p) => (
                <div key={p.id} className="bg-background">
                  <RelatedCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
