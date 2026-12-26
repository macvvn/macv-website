import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { metaFor, ogImage } from "@/lib/seo"
import { siteUrl } from "@/lib/site"
import { boardGrid } from "@/components/board"
import { Container, CtaBand } from "@/components/ui"
import { blogHref, formatDate, getPost, getPosts, inlineMarkdown } from "@/lib/blog"

export const dynamicParams = false

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return {}
  const img = post.image ? { url: post.image.src, alt: post.image.alt } : undefined
  return metaFor(blogHref(post.slug), post.title, post.description, "article", img)
}

export default async function Page({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  const others = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3)
  const url = `${siteUrl}${blogHref(post.slug)}`

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.heading,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: "vi",
      mainEntityOfPage: url,
      image: `${siteUrl}${post.image?.src ?? ogImage.url}`,
      author: { "@type": "Organization", name: "MACV Electronics", url: siteUrl },
      publisher: { "@type": "Organization", name: "MACV Electronics", url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Trang chủ", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
        { "@type": "ListItem", position: 3, name: post.heading, item: url },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="bg-board text-board-text" style={boardGrid}>
        <Container className="py-14 md:py-20">
          <nav aria-label="Breadcrumb" className="font-mono text-[0.68rem] uppercase tracking-[0.14em]">
            <Link href="/" className="hover:text-white">Trang chủ</Link>
            <span className="mx-2 text-board-line">/</span>
            <Link href="/blog" className="hover:text-white">Blog</Link>
          </nav>
          <h1 className="mt-5 max-w-4xl text-3xl font-semibold tracking-tight text-balance text-white md:text-5xl">{post.heading}</h1>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-copper-bright">
            {formatDate(post.date)} · {post.minutes} phút đọc
          </p>
        </Container>
      </section>

      <Container className="grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_16rem]">
        <div className="min-w-0 max-w-3xl">
          {post.image && (
            <figure className="prose-blog mb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={post.image.src} alt={post.image.alt} fetchPriority="high" />
            </figure>
          )}
          <article className="prose-blog" dangerouslySetInnerHTML={{ __html: post.html }} />
          {post.credits.length > 0 && (
            <section className="mt-14 border-t border-line pt-5 text-xs leading-relaxed text-ink-soft">
              <h2 className="font-mono uppercase tracking-[0.14em]">Nguồn ảnh</h2>
              <ul className="mt-2 flex flex-col gap-1 [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-copper">
                {post.credits.map((c) => (
                  <li key={c} dangerouslySetInnerHTML={{ __html: inlineMarkdown(c) }} />
                ))}
              </ul>
            </section>
          )}
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <p className="eyebrow">Nội dung</p>
            <ol className="mt-4 flex flex-col gap-2.5 border-l border-line pl-4 text-sm text-ink-soft">
              {post.toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="hover:text-copper">{t.text}</a>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </Container>

      {others.length > 0 && (
        <section className="border-t border-line bg-sand/50 py-14">
          <Container>
            <p className="eyebrow">Bài viết khác</p>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link href={blogHref(p.slug)} className="group block">
                    {p.image && (
                      <div className="mb-4 aspect-[16/9] overflow-hidden border border-line bg-sand">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image.src}
                          alt={p.image.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <h2 className="text-lg font-semibold tracking-tight text-balance group-hover:text-copper">{p.heading}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
      <CtaBand />
    </>
  )
}
