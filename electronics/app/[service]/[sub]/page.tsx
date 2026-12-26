import { notFound } from "next/navigation"
import type { Metadata } from "next"
import ServiceView from "@/components/service-view"
import { pageMeta } from "@/lib/seo"
import { services, serviceHref } from "@/lib/content"

type Props = { params: Promise<{ service: string; sub: string }> }

export const dynamicParams = false

const find = (service: string, sub: string) => services.find((x) => x.parent === service && x.slug === sub)

export function generateStaticParams() {
  return services.filter((s) => s.parent).map((s) => ({ service: s.parent!, sub: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service, sub } = await params
  const s = find(service, sub)
  return s ? pageMeta(serviceHref(s)) : {}
}

export default async function Page({ params }: Props) {
  const { service, sub } = await params
  const s = find(service, sub)
  if (!s) notFound()
  return <ServiceView s={s} />
}
