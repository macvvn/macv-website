import Link from "next/link"
import { cn } from "@/lib/utils"
import { pages } from "@/lib/content"
import { boardGrid } from "@/components/board"

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto max-w-7xl px-6 lg:px-8", className)}>{children}</div>
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  lead?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance md:text-4xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{lead}</p>}
    </div>
  )
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string
  title: string
  lead: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section className="bg-board text-board-text" style={boardGrid}>
      <Container className="py-16 md:py-24">
        <p className="eyebrow !text-copper-bright">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-white md:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">{lead}</p>
        {children}
      </Container>
    </section>
  )
}

/** Big mono readouts, used inside dark heroes. */
export function Readouts({ items }: { items: { value: React.ReactNode; unit?: string; label: string }[] }) {
  return (
    <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
      {items.map((s) => (
        <div key={s.label}>
          <dd className="font-mono text-4xl font-medium text-white md:text-5xl">
            {s.value}
            {s.unit && <span className="ml-1.5 text-lg text-copper-bright md:text-xl">{s.unit}</span>}
          </dd>
          <dt className="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.14em]">{s.label}</dt>
        </div>
      ))}
    </dl>
  )
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: "primary" | "outline" | "light"
  className?: string
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium uppercase tracking-wider transition-colors",
        variant === "primary" && "bg-copper text-white hover:bg-ink",
        variant === "outline" && "border border-ink text-ink hover:bg-ink hover:text-white",
        variant === "light" && "border border-board-text/40 text-white hover:border-white hover:bg-white hover:text-ink",
        className
      )}
    >
      {children}
    </Link>
  )
}

export function CtaBand() {
  return (
    <section className="bg-copper text-white">
      <Container className="flex flex-col items-start justify-between gap-8 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Gửi Gerber + BOM, nhận báo giá</h2>
          <p className="mt-2 max-w-xl text-white/85">
            Phản hồi trong vòng 2 ngày làm việc.
          </p>
        </div>
        <Link
          href={pages.rfq.href}
          className="shrink-0 bg-white px-6 py-3.5 text-sm font-medium uppercase tracking-wider text-ink transition-colors hover:bg-ink hover:text-white"
        >
          Yêu cầu báo giá →
        </Link>
      </Container>
    </section>
  )
}
