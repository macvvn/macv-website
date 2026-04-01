import type { Metadata } from "next"
import QuoteForm from "@/components/quote-form"

export const metadata: Metadata = {
  title: "Contact MACV | Request a Quote",
  description:
    "Get in touch with MACV for custom merchandise quotes, product enquiries, and partnership opportunities across US and EU markets.",
}

export default function ContactPage() {
  return (
    <main className="bg-background text-foreground">
      <section className="px-6 pt-24 pb-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
            {/* ── Left Column: Contact Info ──────────────────────────── */}
            <div className="flex flex-col gap-10">
              <div>
                <h1 className="font-heading text-5xl font-light leading-tight tracking-tight text-foreground">
                  Let&apos;s Work
                  <br />
                  Together
                </h1>
                <div className="mt-6 h-px w-12 bg-primary" />
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  Whether you have a clear brief or just an early-stage idea,
                  we&apos;re here to help you find the right products at the
                  right price. Fill in the form to request a custom quote and
                  one of our account managers will follow up within 24 hours.
                </p>
              </div>

              {/* Contact Details */}
              <div className="flex flex-col gap-6">
                <h2 className="font-heading text-xl font-light text-foreground">
                  Contact Details
                </h2>

                <div className="flex flex-col gap-4">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-primary/30">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                        aria-hidden="true"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="0" />
                        <path d="m2 4 10 9 10-9" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        Email
                      </p>
                      <a
                        href="mailto:info@macv.com"
                        className="text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary transition-colors"
                      >
                        info@macv.com
                      </a>
                    </div>
                  </div>

                  {/* US Office */}
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-primary/30">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                        aria-hidden="true"
                      >
                        <path d="M20 10c0 4.418-8 12-8 12S4 14.418 4 10a8 8 0 1 1 16 0z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        US Office
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        New York, NY, United States
                      </p>
                    </div>
                  </div>

                  {/* EU Office */}
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-primary/30">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                        aria-hidden="true"
                      >
                        <path d="M20 10c0 4.418-8 12-8 12S4 14.418 4 10a8 8 0 1 1 16 0z" />
                        <circle cx="12" cy="10" r="2.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        EU Office
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        Amsterdam, Netherlands
                      </p>
                    </div>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-primary/30">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3 2" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted-foreground">
                        Working Hours
                      </p>
                      <p className="text-sm font-medium text-foreground">
                        Mon–Fri, 9am–6pm EST / CET
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response note */}
              <div className="border-l-2 border-primary bg-muted/30 px-4 py-3">
                <p className="text-sm text-muted-foreground">
                  Typical response within{" "}
                  <span className="font-medium text-foreground">24 hours</span>{" "}
                  on business days.
                </p>
              </div>

              {/* Social Links */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs uppercase tracking-wider text-muted-foreground">
                  Follow Us
                </h3>
                <div className="flex items-center gap-3">
                  {/* LinkedIn */}
                  <a
                    href="#"
                    aria-label="MACV on LinkedIn"
                    className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a
                    href="#"
                    aria-label="MACV on Instagram"
                    className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* ── Right Column: Quote Form ──────────────────────────────── */}
            <div>
              <h2 className="font-heading text-2xl font-light text-foreground">
                Request a Quote
              </h2>
              <div className="mt-2 h-px w-8 bg-primary" />
              <div className="mt-8">
                <QuoteForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
