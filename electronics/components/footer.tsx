import Link from "next/link"
import Image from "next/image"
import { pages, serviceHref, services } from "@/lib/content"
import { site } from "@/lib/site"

const companyLinks = [pages.about, pages.capabilities, pages.rfq, pages.blog]

// The logo file has a gold mark and dark-grey "macv" letters. On the dark
// footer, keep the mark as is and redraw the letters in light paper colour
// by using the same PNG as a mask (no second logo file needed).
const LOGO = "/macv-logo-removebg.png"
const SPLIT = 30 // % of the width where the mark ends and the letters begin
// (the right 0.6% is trimmed: the PNG has a stray edge line there)

function LogoOnDark() {
  const mask = { maskImage: `url(${LOGO})`, WebkitMaskImage: `url(${LOGO})`, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }
  return (
    <Link href="/" aria-label="MACV Electronics" className="relative block h-9 w-[138px] self-start">
      <Image src={LOGO} alt="" width={978} height={255} className="absolute inset-0 h-full w-full" style={{ clipPath: `inset(0 ${100 - SPLIT}% 0 0)` }} />
      <span aria-hidden="true" className="absolute inset-0 bg-paper" style={{ ...mask, clipPath: `inset(0 0.6% 0 ${SPLIT}%)` }} />
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="bg-board text-board-text">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-4">
          <LogoOnDark />
          <p className="max-w-xs text-sm leading-relaxed">
            Gia công SMT – PCBA, stencil, thiết kế mạch, linh kiện và lắp ráp thành phẩm.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-white">Dịch vụ</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug} className={s.parent ? "pl-4" : ""}>
                <Link href={serviceHref(s)} className="hover:text-copper-bright">{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-white">Công ty</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-copper-bright">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-white">Liên hệ</h2>
          <address className="flex flex-col gap-2.5 text-sm not-italic">
            <a href={`mailto:${site.email}`} className="hover:text-copper-bright">{site.email}</a>
            <a href={site.phoneHref} className="hover:text-copper-bright">{site.phone}</a>
            <span className="leading-relaxed">{site.address}</span>
          </address>
        </div>
      </div>

      <div className="border-t border-board-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} {site.legalName}</p>
          <p>
            Quà tặng doanh nghiệp, merchandise:{" "}
            <a href={site.merchandiseUrl} className="text-copper-bright underline-offset-4 hover:underline">
              macv.com.vn →
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
