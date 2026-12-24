import nodemailer from "nodemailer"
import { NextResponse } from "next/server"
import { services } from "@/lib/content"

const MAX_TOTAL_BYTES = 4 * 1024 * 1024
const MAX_FILES = 10

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

const str = (v: FormDataEntryValue | null, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "")

export async function POST(request: Request) {
  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return NextResponse.json({ error: "Yêu cầu không hợp lệ." }, { status: 400 })
  }

  // Honeypot filled in: pretend it worked and drop it.
  if (str(form.get("website"))) return NextResponse.json({ ok: true })

  const data = {
    name: str(form.get("name")),
    company: str(form.get("company")),
    email: str(form.get("email")),
    phone: str(form.get("phone")),
    service: str(form.get("service")),
    quantity: str(form.get("quantity")),
    message: str(form.get("message"), 5000),
    nda: form.get("nda") === "yes",
  }

  if (!data.name || !data.company || !data.quantity || !data.service || !/^\S+@\S+\.\S+$/.test(data.email)) {
    return NextResponse.json({ error: "Vui lòng điền đầy đủ các trường bắt buộc." }, { status: 400 })
  }

  const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0)
  const total = files.reduce((n, f) => n + f.size, 0)
  if (files.length > MAX_FILES || total > MAX_TOTAL_BYTES) {
    return NextResponse.json({ error: "File quá lớn. Vui lòng gửi link tải thay cho file đính kèm." }, { status: 413 })
  }

  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.error("RFQ: GMAIL_USER / GMAIL_APP_PASSWORD not set")
    return NextResponse.json({ error: "Form chưa được cấu hình. Vui lòng gửi email trực tiếp cho chúng tôi." }, { status: 500 })
  }

  const serviceName = services.find((s) => s.slug === data.service)?.name ?? (data.service === "not-sure" ? "Chưa rõ / nhiều dịch vụ" : data.service)

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company],
    ["Email", data.email],
    ["Phone", data.phone || "—"],
    ["Service", serviceName || "—"],
    ["Quantity", data.quantity],
    ["NDA requested", data.nda ? "YES" : "No"],
    ["Attachments", files.length ? files.map((f) => f.name).join(", ") : "—"],
  ]

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  })

  try {
    await transporter.sendMail({
      from: `"MACV Electronics Website" <${process.env.GMAIL_USER}>`,
      to: process.env.RFQ_TO_EMAIL || "sales.macv@gmail.com",
      replyTo: data.email,
      subject: `[Electronics RFQ] ${serviceName || "General"} from ${data.company}`.replace(/[\r\n]/g, " "),
      html: `
        <div style="font-family:sans-serif;max-width:640px;color:#1a1a1a">
          <h2 style="border-bottom:2px solid #C4622D;padding-bottom:8px">New Electronics RFQ</h2>
          <table style="width:100%;border-collapse:collapse">
            ${rows.map(([k, v]) => `<tr><td style="padding:6px 0;color:#666;width:160px;vertical-align:top">${k}</td><td style="padding:6px 0;font-weight:500">${esc(v)}</td></tr>`).join("")}
          </table>
          <h3 style="margin:24px 0 8px">Ghi chú</h3>
          <p style="background:#f5f5f5;padding:16px;border-left:3px solid #C4622D;margin:0;white-space:pre-wrap">${esc(data.message || "—")}</p>
        </div>`,
      attachments: await Promise.all(
        files.map(async (f) => ({ filename: f.name, content: Buffer.from(await f.arrayBuffer()) }))
      ),
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("RFQ email failed:", err)
    return NextResponse.json({ error: "Không gửi được yêu cầu. Vui lòng gửi email trực tiếp cho chúng tôi." }, { status: 500 })
  }
}
