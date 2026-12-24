import type { Metadata } from "next"
import RfqForm from "@/components/rfq-form"
import RfqPanel from "@/components/rfq-panel"
import { Container } from "@/components/ui"
import { services } from "@/lib/content"

export const metadata: Metadata = {
  title: "Yêu cầu báo giá",
  description: "Gửi file Gerber, BOM và số lượng để MACV Electronics báo giá gia công SMT – PCBA, stencil, thiết kế mạch hoặc box build.",
}

type Props = { searchParams: Promise<{ "dich-vu"?: string }> }

export default async function Page({ searchParams }: Props) {
  const { "dich-vu": service } = await searchParams
  const defaultService = services.some((s) => s.slug === service) ? service : undefined

  return (
    <section className="bg-sand/50 py-12 md:py-20">
      <Container className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
        <RfqPanel eyebrow="Yêu cầu báo giá" asH1 />
        <RfqForm defaultService={defaultService} />
      </Container>
    </section>
  )
}
