import type { Metadata } from "next"
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"
import DraftBanner from "@/components/draft-banner"
import { isDraft, site, siteUrl } from "@/lib/site"
import { ogImage, seo } from "@/lib/seo"

const sans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--font-sans" })
const mono = JetBrains_Mono({ subsets: ["latin", "vietnamese"], variable: "--font-mono", weight: ["400", "500"] })

const { title, description } = seo["/"]

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | MACV Electronics" },
  description,
  icons: { icon: "/macv-logo-removebg-preview.png", apple: "/macv-logo-removebg-preview.png" },
  openGraph: { title, description, url: "/", type: "website", siteName: site.name, locale: "vi_VN", images: [ogImage] },
  twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  // While in draft, keep every page out of search engines.
  robots: isDraft ? { index: false, follow: false } : { index: true, follow: true },
}

const gaId = process.env.NEXT_PUBLIC_GA_ID

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        {!isDraft && gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: site.name,
              legalName: site.legalName,
              url: siteUrl,
              logo: `${siteUrl}/macv-logo-removebg.png`,
              parentOrganization: { "@type": "Organization", name: "MACV", url: site.merchandiseUrl },
              contactPoint: { "@type": "ContactPoint", telephone: "+84857020202", email: site.email, contactType: "sales" },
              address: { "@type": "PostalAddress", streetAddress: "3 Bees Tower, 281 Nguyễn Văn Trỗi", addressLocality: "TP. Hồ Chí Minh", addressCountry: "VN" },
            }),
          }}
        />
        <DraftBanner />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
