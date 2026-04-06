import { Cormorant_Garamond, DM_Sans } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Nav from "@/components/nav"
import Footer from "@/components/footer"
import { TooltipProvider } from "@/components/ui/tooltip"
import type { Metadata } from "next"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["300", "400", "500", "600", "700"],
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://macv-website.vercel.app"),
  title: "MACV | Custom Merchandise OEM & ODM",
  description: "MACV specializes in OEM & ODM trading of soft goods, paper-based packaging, and hard goods. Serving US & EU markets.",
  icons: {
    icon: "/macv-logo-removebg-preview.png",
    shortcut: "/macv-logo-removebg-preview.png",
    apple: "/macv-logo-removebg-preview.png",
  },
  openGraph: {
    title: "MACV | Custom Merchandise OEM & ODM",
    description: "MACV specializes in OEM & ODM trading of soft goods, paper-based packaging, and hard goods. Serving US & EU markets.",
    images: [{ url: "/macv-open-graph.png", width: 1200, height: 630, alt: "MACV" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MACV | Custom Merchandise OEM & ODM",
    description: "MACV specializes in OEM & ODM trading of soft goods, paper-based packaging, and hard goods. Serving US & EU markets.",
    images: ["/macv-open-graph.png"],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-N9DB9JZT');`}
        </Script>
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PYV24P48DE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PYV24P48DE');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N9DB9JZT"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "MACV Trading Service Import Export Company Limited",
              "url": "https://macv-website.vercel.app",
              "logo": "https://macv-website.vercel.app/macv-logo-removebg.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+84857020202",
                "email": "sales.macv@gmail.com",
                "contactType": "sales"
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "3 Bees Tower, 281 Nguyen Van Troi Street",
                "addressLocality": "Ho Chi Minh City",
                "addressCountry": "VN"
              },
              "sameAs": []
            })
          }}
        />
        <ThemeProvider>
          <TooltipProvider>
            <Nav />
            <main>{children}</main>
            <Footer />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
