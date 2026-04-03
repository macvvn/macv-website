"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* ── Top utility bar ── */}
      <div
        className={cn(
          "hidden md:block border-b transition-all duration-300 overflow-hidden",
          scrolled
            ? "h-0 opacity-0 border-transparent"
            : "h-9 opacity-100 border-border bg-background"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-end gap-6">
          {/* Email */}
          <a
            href="mailto:sales.macv@gmail.com"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="0" />
              <path d="m2 4 10 9 10-9" />
            </svg>
            sales.macv@gmail.com
          </a>

          {/* Divider */}
          <span className="h-3 w-px bg-border" />

          {/* Phone */}
          <a
            href="tel:+84857020202"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
            </svg>
            +84 857 020202
          </a>
        </div>
      </div>

      {/* ── Main nav bar ── */}
      <div
        className={cn(
          "transition-all duration-300",
          scrolled
            ? "bg-background/95 backdrop-blur-sm shadow-sm border-b border-border"
            : "bg-background border-b border-border"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <Image
              src="/macv-logo-removebg.png"
              alt="MACV"
              width={120}
              height={40}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm tracking-wider uppercase font-sans transition-colors hover:text-primary",
                  pathname === link.href || pathname.startsWith(link.href + "/")
                    ? "text-primary font-medium"
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + mobile */}
          <div className="flex items-center gap-3">
            <Button
              asChild
              size="sm"
              className="hidden md:flex rounded-none tracking-wider uppercase text-xs font-medium px-5"
            >
              <Link href="/contact">Get a Quote</Link>
            </Button>

            {/* Mobile hamburger */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  className="md:hidden flex flex-col gap-1.5 p-2"
                  aria-label="Menu"
                >
                  <span className={cn("block h-px w-6 bg-foreground transition-all duration-300 origin-center", open && "rotate-45 translate-y-2")} />
                  <span className={cn("block h-px w-6 bg-foreground transition-all duration-300", open && "opacity-0 scale-x-0")} />
                  <span className={cn("block h-px w-6 bg-foreground transition-all duration-300 origin-center", open && "-rotate-45 -translate-y-2")} />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] bg-background border-l border-border">
                <div className="flex flex-col gap-8 pt-12 px-6">
                  <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
                    <Image
                      src="/macv-logo-removebg.png"
                      alt="MACV"
                      width={100}
                      height={34}
                      className="h-8 w-auto object-contain"
                    />
                  </Link>
                  <nav className="flex flex-col gap-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          "text-lg tracking-wider uppercase font-sans transition-colors hover:text-primary",
                          pathname === link.href || pathname.startsWith(link.href + "/")
                            ? "text-primary font-medium"
                            : "text-foreground"
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  {/* Mobile contact info */}
                  <div className="flex flex-col gap-3 pt-2 border-t border-border">
                    <a href="tel:+84857020202" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z" />
                      </svg>
                      +84 857 020202
                    </a>
                    <a href="mailto:sales.macv@gmail.com" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="4" width="20" height="16" rx="0" />
                        <path d="m2 4 10 9 10-9" />
                      </svg>
                      sales.macv@gmail.com
                    </a>
                  </div>

                  <Button
                    asChild
                    className="rounded-none tracking-wider uppercase text-xs font-medium"
                  >
                    <Link href="/contact" onClick={() => setOpen(false)}>
                      Get a Quote
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
