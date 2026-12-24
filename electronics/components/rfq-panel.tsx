import { boardGrid } from "@/components/board"
import { site } from "@/lib/site"

const checklist = ["Gerber / ODB++ (kèm lớp paste)", "BOM có MPN", "CPL / pick-and-place", "Số lượng mẫu, mỗi đơn, mỗi năm"]

/** Dark board panel shown beside the RFQ form: what to send, and contacts. */
export default function RfqPanel({ eyebrow, asH1 = false }: { eyebrow: string; asH1?: boolean }) {
  const Heading = asH1 ? "h1" : "h2"
  return (
    <div className="flex flex-col rounded-lg bg-board p-8 text-board-text md:p-10" style={boardGrid}>
      <p className="eyebrow !text-copper-bright">{eyebrow}</p>
      <Heading className="mt-3 text-3xl font-semibold tracking-tight text-white md:text-4xl">Gửi file, nhận báo giá</Heading>
      <p className="mt-4 leading-relaxed">
        Phản hồi trong vòng 2 ngày làm việc.
      </p>

      <p className="mt-10 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-copper-bright">Cần gửi</p>
      <ul className="mt-4 space-y-3">
        {checklist.map((c, i) => (
          <li key={c} className="flex items-center gap-3">
            <span aria-hidden="true" className="size-3 shrink-0 rounded-full border-2 border-copper-bright" />
            <span className="font-mono text-xs text-copper-bright">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-white">{c}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-sm leading-relaxed">Dán link file (Drive, WeTransfer) vào ghi chú, hoặc gửi file qua email.</p>

      <div className="mt-auto pt-10 text-sm">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em]">Liên hệ trực tiếp</p>
        <p className="mt-3"><a href={`mailto:${site.email}`} className="text-white hover:text-copper-bright">{site.email}</a></p>
        <p className="mt-1"><a href={site.phoneHref} className="text-white hover:text-copper-bright">{site.phone}</a></p>
      </div>
    </div>
  )
}
