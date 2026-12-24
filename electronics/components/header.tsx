"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { childServices, pages, serviceHref, topServices } from "@/lib/content"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const utilityLinks = [pages.about, pages.capabilities]

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/")

  return (
    <header className="sticky top-0 z-40">
      {/* Utility bar: secondary pages + contact */}
      <div className="hidden bg-sand/70 md:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs text-ink-soft lg:px-8">
          <nav className="flex gap-6" aria-label="Thông tin">
            {utilityLinks.map((l) => (
              <Link key={l.href} href={l.href} className={cn("hover:text-copper", isActive(l.href) && "text-copper")}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-6">
            <a href={`mailto:${site.email}`} className="hover:text-copper">{site.email}</a>
            <a href={site.phoneHref} className="hover:text-copper">{site.phone}</a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="MACV Electronics, trang chủ">
            <Image src="/macv-logo-removebg.png" alt="MACV" width={120} height={40} className="h-9 w-auto" priority />
            <span className="hidden border-l border-line pl-3 font-mono text-[0.65rem] uppercase leading-tight tracking-[0.16em] text-ink-soft sm:block">
              Electronics
              <br />
              Manufacturing
            </span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex" aria-label="Dịch vụ">
            {topServices.map((s) => {
              const kids = childServices(s.slug)
              const href = serviceHref(s)
              const linkCls = cn(
                "whitespace-nowrap text-sm transition-colors hover:text-copper",
                isActive(href) ? "font-medium text-copper" : "text-ink"
              )
              if (!kids.length)
                return (
                  <Link key={s.slug} href={href} className={linkCls}>
                    {s.name}
                  </Link>
                )
              return (
                <div key={s.slug} className="group relative">
                  <Link href={href} className={cn(linkCls, "flex items-center gap-1.5 py-5")} aria-haspopup="true">
                    {s.name}
                    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180">
                      <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </Link>
                  <div className="invisible absolute top-full left-0 w-80 translate-y-1 border border-line bg-paper opacity-0 shadow-lg transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <Link href={href} className="block border-b border-line px-5 py-4 hover:bg-sand/60">
                      <span className="text-sm font-medium">{s.name}</span>
                      <span className="mt-0.5 block text-xs text-ink-soft">{s.navDesc}</span>
                    </Link>
                    {kids.map((k) => (
                      <Link
                        key={k.slug}
                        href={serviceHref(k)}
                        className={cn("block border-l-2 px-5 py-4 hover:bg-sand/60", isActive(serviceHref(k)) ? "border-copper" : "border-transparent")}
                      >
                        <span className="text-sm font-medium">{k.name}</span>
                        <span className="mt-0.5 block text-xs text-ink-soft">{k.navDesc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={pages.rfq.href}
              className="hidden whitespace-nowrap bg-copper px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-white transition-colors hover:bg-ink sm:inline-block"
            >
              Báo giá
            </Link>
            <button
              type="button"
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 xl:hidden"
              aria-label={open ? "Đóng menu" : "Mở menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((o) => !o)}
            >
              <span className={cn("block h-px w-6 bg-ink transition-transform", open && "translate-y-[3.5px] rotate-45")} />
              <span className={cn("block h-px w-6 bg-ink transition-transform", open && "-translate-y-[3.5px] -rotate-45")} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-paper xl:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-6 py-4" aria-label="Menu di động" onClick={() => setOpen(false)}>
            {topServices.map((s) => (
              <div key={s.slug} className="border-b border-line py-3">
                <Link href={serviceHref(s)} className={cn("block", isActive(serviceHref(s)) ? "font-medium text-copper" : "text-ink")}>
                  {s.name}
                  <span className="block text-xs text-ink-soft">{s.navDesc}</span>
                </Link>
                {childServices(s.slug).map((k) => (
                  <Link
                    key={k.slug}
                    href={serviceHref(k)}
                    className={cn("mt-3 block border-l border-line pl-4 text-sm", isActive(serviceHref(k)) ? "text-copper" : "text-ink")}
                  >
                    {k.name}
                    <span className="block text-xs text-ink-soft">{k.navDesc}</span>
                  </Link>
                ))}
              </div>
            ))}
            <div className="flex flex-wrap gap-x-5 gap-y-2 py-4 text-sm text-ink-soft">
              {utilityLinks.map((l) => (
                <Link key={l.href} href={l.href}>{l.label}</Link>
              ))}
            </div>
            <Link href={pages.rfq.href} className="bg-copper px-4 py-3 text-center text-sm font-medium uppercase tracking-wider text-white">
              Yêu cầu báo giá
            </Link>
            <a href={site.phoneHref} className="mt-4 text-sm text-ink-soft">{site.phone}</a>
          </nav>
        </div>
      )}
    </header>
  )
}
