import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
import { products, getProductBySlug } from "@/lib/products"
import type { Product } from "@/lib/products"
import QuoteForm from "@/components/quote-form"
import ProductGallery from "@/components/product-gallery"
import { ProductSketch } from "@/components/product-sketch"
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
  const { category, slug } = await params
  const product = getProductBySlug(slug)
  if (!product) return { title: "Product Not Found" }
  const description = product.description.slice(0, 160)
  return {
    title: `${product.name} | MACV Custom Merchandise`,
    description,
    alternates: { canonical: `/products/${category}/${slug}` },
    openGraph: {
      title: `${product.name} | MACV Custom Merchandise`,
      description,
      url: `/products/${category}/${slug}`,
      type: "website",
      ...(product.image ? { images: [{ url: product.image, width: 800, height: 800, alt: product.name }] } : {}),
    },
  }
}


// ─── Related Product Card ──────────────────────────────────────────────────────

function RelatedCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.category}/${product.slug}`}
      className="group flex flex-col border border-border bg-card hover:border-foreground/30 transition-colors duration-200"
    >
      <div className="relative aspect-square border-b border-border bg-background overflow-hidden">
        {product.image ? (
          <>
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
          <div className="w-full h-full flex items-center justify-center p-5">
            <div className="w-full h-full max-w-[100px] max-h-[100px] text-foreground/45 group-hover:text-foreground/65 transition-colors">
              <ProductSketch subcategory={product.subcategory} slug={product.slug} />
            </div>
          </div>
        )}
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description,
            "category": product.subcategory,
            "brand": {
              "@type": "Brand",
              "name": "MACV"
            },
            ...(product.image ? { "image": `https://macv-website.vercel.app${product.image}` } : {}),
            "offers": {
              "@type": "Offer",
              "availability": "https://schema.org/InStock",
              "seller": {
                "@type": "Organization",
                "name": "MACV Trading Service Import Export Company Limited"
              }
            }
          })
        }}
      />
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
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left column — Product Visual */}
          <div className="flex flex-col gap-8">
            {/* Product image gallery */}
            <ProductGallery
              images={product.images}
              image={product.image}
              name={product.name}
              subcategory={product.subcategory}
              slug={product.slug}
            />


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
