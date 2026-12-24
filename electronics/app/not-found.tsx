import { ButtonLink, Container } from "@/components/ui"

export default function NotFound() {
  return (
    <Container className="py-28">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Không tìm thấy trang này.</h1>
      <div className="mt-8"><ButtonLink href="/">Về trang chủ</ButtonLink></div>
    </Container>
  )
}
