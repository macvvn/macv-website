import type { Metadata } from "next"
import Image from "next/image"

export const metadata: Metadata = {
  title: "About MACV | OEM & ODM Trading Specialist",
  description: "MACV specializes in OEM & ODM trading of soft goods, paper-based packaging, and hard goods. Small-batch production, agile supply chain, serving US & EU markets.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About MACV | OEM & ODM Trading Specialist",
    description: "MACV specializes in OEM & ODM trading of soft goods, paper-based packaging, and hard goods. Small-batch production, agile supply chain, serving US & EU markets.",
    url: "/about",
    type: "website",
  },
}

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden mt-[100px]">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/macv-vietnam-about-us.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-background/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 pt-16 pb-16 md:px-16 lg:px-24">
          <div className="mx-auto max-w-5xl flex flex-col items-center text-center">
            <h1 className="font-heading text-6xl font-light leading-tight tracking-tight text-foreground">
              About MACV
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground">
              OEM &amp; ODM trading specialist in soft goods, paper-based packaging, and hard goods, serving US &amp; EU markets.
            </p>
          </div>
        </div>
      </section>

      {/* ── Story Section ─────────────────────────────────────────────── */}
      <section className="px-6 py-16 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {/* Left: italic quote + image */}
          <div className="flex flex-col gap-6">
            <blockquote className="font-heading text-3xl font-light italic leading-snug text-foreground">
              "Quality, efficiency, and flexibility, with the agility to serve businesses of every size."
            </blockquote>
            <div className="relative w-full aspect-[4/3] overflow-hidden mt-6">
              <Image
                src="/mac-xuong.JPG"
                alt="MACV production workshop"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right: company copy */}
          <div className="flex flex-col gap-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Our company specializes in trading a wide range of products OEM &amp; ODM, including soft goods,
              paper-based packaging, and essential hard goods such as decorative wooden items. With a strong
              focus on quality, efficiency, and flexibility, we offer a competitive advantage by accommodating
              small-batch production orders while ensuring fast and adaptable manufacturing processes.
            </p>
            <p>
              Unlike many large-scale manufacturers that require high minimum order quantities, we cater to
              businesses looking for customized, limited-run productions without compromising on quality or
              delivery time. Our agile supply chain and skilled production team enable us to quickly respond
              to market demands, helping our clients stay ahead of trends and efficiently meet their
              customers&apos; needs.
            </p>
            <p>
              Whether you&apos;re sourcing eco-friendly packaging, stylish soft goods (apparel, backpack, bag,
              scarf, beanie, headwear, …) or high-quality wooden decor, our company provides a reliable,
              cost-effective, and flexible solution tailored to your business requirements. Partner with us
              to experience seamless, hassle-free trading with a trusted supplier committed to your success.
            </p>
            <p>
              Besides, we also have an <strong className="text-foreground font-medium">On-demand Sourcing Service</strong> designed
              to make your trading experience even more efficient and cost-effective. With this service, we
              aim to bridge the gap between buyers and suppliers by leveraging our extensive network and
              expertise in global sourcing.
            </p>
          </div>
        </div>
      </section>

      {/* ── Values Section ────────────────────────────────────────────── */}
      <section className="bg-muted/40 px-6 py-20 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-heading text-4xl font-light text-foreground">
            What We Stand For
          </h2>
          <div className="mt-2 h-px w-10 bg-primary" />

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Value 1 */}
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-xl font-light text-foreground">
                Quality First
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Every product meets US &amp; EU safety and compliance standards.
                We don't cut corners, and neither do our factories.
              </p>
            </div>

            {/* Value 2 */}
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-xl font-light text-foreground">
                Transparent Pricing
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                No hidden fees. Clear MOQ, pricing, and lead times upfront, so
                you can plan and budget with confidence.
              </p>
            </div>

            {/* Value 3 */}
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-xl font-light text-foreground">
                End-to-End Support
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                From artwork to delivery, a dedicated account manager guides
                every order, one point of contact throughout the entire process.
              </p>
            </div>

            {/* Value 4 */}
            <div className="flex flex-col gap-4">
              <h3 className="font-heading text-xl font-light text-foreground">
                Sustainable Options
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Eco-friendly materials and sustainable packaging are available on
                request, helping your brand meet its environmental commitments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────────────────── */}
      <section className="bg-primary px-6 py-10 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-y-6">
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="font-heading text-4xl font-light text-primary-foreground">
                100+
              </span>
              <span className="text-xs uppercase tracking-widest text-primary-foreground/70">
                Brands Served
              </span>
            </div>
            <div className="hidden h-10 w-px bg-primary-foreground/20 md:block" />
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="font-heading text-4xl font-light text-primary-foreground">
                36
              </span>
              <span className="text-xs uppercase tracking-widest text-primary-foreground/70">
                Product Categories
              </span>
            </div>
            <div className="hidden h-10 w-px bg-primary-foreground/20 md:block" />
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="font-heading text-4xl font-light text-primary-foreground">
                4+
              </span>
              <span className="text-xs uppercase tracking-widest text-primary-foreground/70">
                Years Experience
              </span>
            </div>
            <div className="hidden h-10 w-px bg-primary-foreground/20 md:block" />
            <div className="flex flex-col items-center gap-1 text-center">
              <span className="font-heading text-4xl font-light text-primary-foreground">
                US &amp; EU
              </span>
              <span className="text-xs uppercase tracking-widest text-primary-foreground/70">
                Target Markets
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process Section ──────────────────────────────────────────── */}
      <section className="px-6 py-20 md:px-16 lg:px-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-heading text-4xl font-light text-foreground">
            How We Work
          </h2>
          <div className="mt-2 h-px w-10 bg-primary" />

          {/* Timeline */}
          <div className="mt-16 flex flex-col lg:flex-row">
            {[
              {
                step: "01",
                title: "Inquiry & Brief",
                description:
                  "Tell us about your brand, product needs, quantity, and timeline. We'll respond within 24 hours with initial pricing and options.",
              },
              {
                step: "02",
                title: "Sampling & Approval",
                description:
                  "We produce physical or digital samples for your review. Revisions are made until you're fully satisfied before production begins.",
              },
              {
                step: "03",
                title: "Production",
                description:
                  "Your order enters our vetted factory network. Regular production updates keep you informed at every milestone.",
              },
              {
                step: "04",
                title: "Quality Check & Delivery",
                description:
                  "Every batch undergoes QC inspection before shipping. We handle freight, customs documentation, and final delivery to your door.",
              },
            ].map((item, i, arr) => (
              <div key={item.step} className="flex lg:flex-col flex-1 group">
                {/* Connector row (step circle + horizontal line) */}
                <div className="flex lg:flex-row flex-col items-center lg:items-start">
                  {/* Circle */}
                  <div className="shrink-0 w-10 h-10 rounded-full border-2 border-primary bg-background flex items-center justify-center z-10">
                    <span className="font-sans text-xs font-medium text-primary tracking-wider">{item.step}</span>
                  </div>
                  {/* Line to next step */}
                  {i < arr.length - 1 && (
                    <div className="lg:flex-1 lg:h-px lg:w-auto h-8 w-px bg-border lg:mt-[19px] mx-auto lg:mx-0" />
                  )}
                </div>

                {/* Card content */}
                <div className="lg:mt-6 ml-5 lg:ml-0 pb-10 lg:pb-0 lg:pr-8 flex flex-col gap-2">
                  <h3 className="font-heading text-lg font-light text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
