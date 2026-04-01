import { Cormorant_Garamond, DM_Sans } from "next/font/google"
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
  title: "MACV | Custom Merchandise OEM & ODM",
  description: "MACV specializes in OEM & ODM trading of soft goods, paper-based packaging, and hard goods. Serving US & EU markets.",
  icons: {
    icon: "/macv-logo-removebg-preview.png",
    shortcut: "/macv-logo-removebg-preview.png",
    apple: "/macv-logo-removebg-preview.png",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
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
