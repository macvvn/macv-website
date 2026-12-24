"use client"

import { useState } from "react"
import { services } from "@/lib/content"

const field = "w-full border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-copper"
const label = "mb-2 block font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-soft"

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string }

export default function RfqForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const id = (name: string) => `rfq-${name}`

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus({ kind: "sending" })
    const data = new FormData(e.currentTarget)
    try {
      const res = await fetch("/api/rfq", { method: "POST", body: data })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || "Có lỗi xảy ra, vui lòng thử lại.")
      setStatus({ kind: "done" })
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Có lỗi xảy ra, vui lòng thử lại." })
    }
  }

  if (status.kind === "done") {
    return (
      <div className="bg-white p-10">
        <p className="eyebrow">Đã nhận RFQ</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">Cảm ơn bạn. MACV sẽ phản hồi qua email.</h3>
        <p className="mt-3 leading-relaxed text-ink-soft">Nếu cần thêm thông tin để báo giá, chúng tôi sẽ liên hệ lại.</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 bg-white p-6 sm:grid-cols-2 md:p-8">
      {/* Honeypot: hidden from people, filled in by bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {/* 1. The job */}
      <div>
        <label htmlFor={id("service")} className={label}>Dịch vụ *</label>
        <select id={id("service")} name="service" required className={field} defaultValue={defaultService ?? ""}>
          <option value="" disabled>Chọn…</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.parent ? "— " : ""}{s.name}</option>
          ))}
          <option value="not-sure">Nhiều dịch vụ / chưa rõ</option>
        </select>
      </div>
      <div>
        <label htmlFor={id("quantity")} className={label}>Số lượng *</label>
        <input id={id("quantity")} name="quantity" required placeholder="VD: 50 mẫu, 5.000 / tháng" className={field} />
      </div>

      {/* 2. Contact */}
      <div>
        <label htmlFor={id("name")} className={label}>Họ tên *</label>
        <input id={id("name")} name="name" required className={field} autoComplete="name" />
      </div>
      <div>
        <label htmlFor={id("company")} className={label}>Công ty *</label>
        <input id={id("company")} name="company" required className={field} autoComplete="organization" />
      </div>
      <div>
        <label htmlFor={id("email")} className={label}>Email *</label>
        <input id={id("email")} name="email" type="email" required className={field} autoComplete="email" />
      </div>
      <div>
        <label htmlFor={id("phone")} className={label}>Điện thoại / Zalo</label>
        <input id={id("phone")} name="phone" className={field} autoComplete="tel" />
      </div>

      {/* 3. Optional */}
      <div className="sm:col-span-2">
        <label htmlFor={id("message")} className={label}>Ghi chú</label>
        <textarea
          id={id("message")}
          name="message"
          rows={3}
          placeholder="Link file Gerber / BOM (Drive, WeTransfer), ngày cần hàng, yêu cầu test…"
          className={field}
        />
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="nda" value="yes" className="mt-1 accent-[var(--color-copper)]" />
          <span>Gửi NDA cho tôi trước</span>
        </label>
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="bg-copper px-8 py-3.5 text-sm font-medium uppercase tracking-wider text-white transition-colors hover:bg-ink disabled:opacity-50"
        >
          {status.kind === "sending" ? "Đang gửi…" : "Gửi RFQ"}
        </button>
      </div>
      {status.kind === "error" && <p className="text-sm text-red-700 sm:col-span-2" role="alert">{status.message}</p>}
    </form>
  )
}
