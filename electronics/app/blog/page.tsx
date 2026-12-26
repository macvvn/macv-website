import type { Metadata } from "next"
import Link from "next/link"
import { pageMeta } from "@/lib/seo"
import { Container, CtaBand, PageHero } from "@/components/ui"
import { blogHref, formatDate, getPosts } from "@/lib/blog"

export const metadata: Metadata = pageMeta("/blog")

export default function Page() {
  const posts = getPosts()
  return (
    <>
      <PageHero
        eyebrow="Blog kỹ thuật"
        title="Kiến thức SMT, PCBA và sản xuất điện tử"
        lead="Bài viết ngắn gọn cho kỹ sư và người mua hàng: thuật ngữ, quy trình, và cách chuẩn bị file để báo giá nhanh hơn."
      />
      <section className="py-16 md:py-24">
        <Container>
          <ul className="grid border-t border-l border-line md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug} className="border-r border-b border-line bg-paper">
                <Link href={blogHref(p.slug)} className="group flex h-full flex-col transition-colors hover:bg-sand">
                  {p.image && (
                    <div className="aspect-[16/9] overflow-hidden border-b border-line bg-sand">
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
                  <div className="flex flex-1 flex-col p-7">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-ink-soft">
                    {formatDate(p.date)} · {p.minutes} phút đọc
                  </p>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-balance group-hover:text-copper">{p.heading}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{p.description}</p>
                  <span className="mt-6 text-sm font-medium text-copper">Đọc bài →</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
