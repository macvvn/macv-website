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
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-sm shadow-sm border-b border-border"
          : "bg-transparent"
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
                <span
                  className={cn(
                    "block h-px w-6 bg-foreground transition-all duration-300 origin-center",
                    open && "rotate-45 translate-y-2"
                  )}
                />
                <span
                  className={cn(
                    "block h-px w-6 bg-foreground transition-all duration-300",
                    open && "opacity-0 scale-x-0"
                  )}
                />
                <span
                  className={cn(
                    "block h-px w-6 bg-foreground transition-all duration-300 origin-center",
                    open && "-rotate-45 -translate-y-2"
                  )}
                />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-background border-l border-border">
              <div className="flex flex-col gap-8 pt-12">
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
                <Button
                  asChild
                  className="rounded-none tracking-wider uppercase text-xs font-medium mt-4"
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
    </header>
  )
}
