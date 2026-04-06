import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Privacy Policy | MACV",
  description: "Read MACV's privacy policy to understand how we collect, use, and protect your personal data in compliance with GDPR and applicable US regulations.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | MACV",
    description: "Read MACV's privacy policy to understand how we collect, use, and protect your personal data in compliance with GDPR and applicable US regulations.",
    url: "/privacy",
    type: "website",
  },
}

export default function PrivacyPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="px-6 pt-28 pb-16 md:px-16 lg:px-24 border-b border-border">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-heading text-5xl font-light leading-tight tracking-tight text-foreground mb-4">
            Privacy Policy
          </h1>
          <div className="h-px w-12 bg-primary mb-6" />
          <p className="text-sm text-muted-foreground font-sans">Last updated: January 2026</p>
        </div>
      </section>

      <section className="px-6 py-16 md:px-16 lg:px-24">
        <div className="mx-auto max-w-3xl flex flex-col gap-12 font-sans text-base leading-relaxed text-muted-foreground">

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">1. Who We Are</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>
              MACV Trading Service Import Export Company Limited ("MACV", "we", "us") operates the website at macv.com.
              We provide OEM and ODM merchandise sourcing services to brands across the US and EU.
              This policy explains how we handle personal information collected through our website and business operations.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">2. Information We Collect</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>We collect information you provide directly, including:</p>
            <ul className="flex flex-col gap-2 pl-4">
              {[
                "Name and contact details (email, phone number, company name) submitted via our quote or contact forms",
                "Project details such as product requirements, quantities, and timelines",
                "Communication records from email or other correspondence with our team",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 shrink-0 rounded-full bg-primary/60" />
                  {item}
                </li>
              ))}
            </ul>
            <p>
              We may also collect basic technical data such as IP address and browser type through standard web server logs,
              solely for security and operational purposes.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">3. How We Use Your Information</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>We use the information you provide to:</p>
            <ul className="flex flex-col gap-2 pl-4">
              {[
                "Respond to your quote requests and business inquiries",
                "Manage ongoing orders and communicate production updates",
                "Send relevant product information or updates you have requested",
                "Comply with applicable legal and regulatory obligations",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 w-1 h-1 shrink-0 rounded-full bg-primary/60" />
                  {item}
                </li>
              ))}
            </ul>
            <p>We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">4. Data Sharing</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>
              Your information may be shared with manufacturing and logistics partners strictly as required to fulfil
              your order. These parties are bound by confidentiality obligations and are not permitted to use your
              data for any other purpose. We may also disclose information where required by law or government authorities.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">5. Data Retention</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>
              We retain your information for as long as necessary to fulfil the purposes described in this policy,
              or as required by applicable law. Inquiry and order records are typically retained for up to 5 years
              for accounting and compliance purposes.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">6. Your Rights</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>
              Depending on your location, you may have the right to access, correct, or request deletion of your
              personal data. EU residents have rights under the General Data Protection Regulation (GDPR).
              US residents in applicable states may have rights under local privacy laws.
            </p>
            <p>
              To exercise any of these rights, please contact us at{" "}
              <a href="mailto:sales.macv@gmail.com" className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors">
                sales.macv@gmail.com
              </a>. We will respond within 30 days.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">7. Security</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>
              We take reasonable technical and organisational measures to protect your information from unauthorised
              access, loss, or misuse. However, no method of transmission over the internet is completely secure
              and we cannot guarantee absolute security.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">8. Changes to This Policy</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>
              We may update this policy from time to time. Any changes will be posted on this page with an updated
              date. We encourage you to review this policy periodically.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-2xl font-light text-foreground">9. Contact</h2>
            <div className="h-px w-8 bg-primary/40" />
            <p>
              If you have any questions about this Privacy Policy or how we handle your data, please contact us:
            </p>
            <div className="border border-border p-5 flex flex-col gap-1 text-sm">
              <p className="text-foreground font-medium">MACV Trading Service Import Export Company Limited</p>
              <p>Email: <a href="mailto:sales.macv@gmail.com" className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors">sales.macv@gmail.com</a></p>
              <p>Or use our <Link href="/contact" className="text-primary underline underline-offset-4 hover:text-primary/80 transition-colors">contact form</Link>.</p>
            </div>
          </div>

        </div>
      </section>
    </main>
  )
}
