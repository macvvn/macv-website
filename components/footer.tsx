import Link from "next/link"
import Image from "next/image"

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
]

const productLinks = [
  { href: "/products/softgoods", label: "Soft goods" },
  { href: "/products/hardgoods", label: "Hard goods" },
  { href: "/products", label: "View All" },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Brand column */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
              <Image
                src="/macv-logo-removebg.png"
                alt="MACV"
                width={120}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[220px]">
              Custom merchandise for brands that care about quality. Soft goods, hard goods, and beyond.
            </p>
            <p className="text-xs text-muted-foreground tracking-wider uppercase mt-2">
              Serving US &amp; EU Markets
            </p>
            <a
              href="https://electronics.macv.com.vn"
              className="mt-2 inline-flex items-center gap-2 self-start border border-foreground px-4 py-2.5 text-xs font-medium tracking-widest uppercase text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              MACV Electronics
              <span aria-hidden="true">→</span>
            </a>
            <p className="-mt-2 text-xs text-muted-foreground">SMT – PCBA &amp; box build manufacturing</p>
          </div>

          {/* Company column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-medium tracking-widest uppercase text-foreground">
              Company
            </h3>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-medium tracking-widest uppercase text-foreground">
              Products
            </h3>
            <ul className="flex flex-col gap-3">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-medium tracking-widest uppercase text-foreground">
              Get in Touch
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:sales.macv@gmail.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  sales.macv@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+84857020202"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +84 857 020 202
                </a>
              </li>
              <li className="pt-2">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  3 Bees Tower, 281 Nguyen Van Troi Street,<br />
                  Phu Nhuan Ward, Ho Chi Minh City, Vietnam
                </p>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} MACV Trading Service Import Export Company Limited. Designed &amp; Built by{" "}
            <a
              href="https://www.growthtrait.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors underline underline-offset-2"
            >
              Growthtrait
            </a>
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
