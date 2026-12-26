import { notFound } from "next/navigation"
import type { Metadata } from "next"
import ServiceView from "@/components/service-view"
import { pageMeta } from "@/lib/seo"
import { topServices, serviceHref } from "@/lib/content"

type Props = { params: Promise<{ service: string }> }

// Only the services in lib/content.ts exist; any other slug is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return topServices.map((s) => ({ service: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service } = await params
  const s = topServices.find((x) => x.slug === service)
  return s ? pageMeta(serviceHref(s)) : {}
}

export default async function Page({ params }: Props) {
  const { service } = await params
  const s = topServices.find((x) => x.slug === service)
  if (!s) notFound()
  return <ServiceView s={s} />
}
