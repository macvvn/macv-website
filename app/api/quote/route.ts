import nodemailer from "nodemailer"
import { NextResponse } from "next/server"

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

export async function POST(request: Request) {
  const body = await request.json()
  const { fullName, companyName, email, phone, country, productOfInterest, quantityRequired, message } = body

  const countryLabels: Record<string, string> = {
    us: "United States", gb: "United Kingdom", de: "Germany",
    fr: "France", nl: "Netherlands", it: "Italy", es: "Spain",
    "other-eu": "Other EU", other: "Other",
  }

  try {
    await transporter.sendMail({
      from: `"MACV Website" <${process.env.GMAIL_USER}>`,
      to: "sales.macv@gmail.com",
      replyTo: email,
      subject: `New Quote Request — ${productOfInterest || "General Inquiry"} from ${companyName}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; color: #1a1a1a;">
          <h2 style="border-bottom: 2px solid #C4622D; padding-bottom: 8px;">New Quote Request</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="padding: 8px 0; color: #666; width: 160px;">Full Name</td><td style="padding: 8px 0; font-weight: 500;">${fullName}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Company</td><td style="padding: 8px 0; font-weight: 500;">${companyName}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Email</td><td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Phone</td><td style="padding: 8px 0;">${phone || "—"}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Country</td><td style="padding: 8px 0;">${countryLabels[country] ?? country}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Product</td><td style="padding: 8px 0;">${productOfInterest || "—"}</td></tr>
            <tr><td style="padding: 8px 0; color: #666;">Quantity</td><td style="padding: 8px 0;">${quantityRequired || "—"}</td></tr>
          </table>
          <h3 style="margin-top: 24px; margin-bottom: 8px;">Message</h3>
          <p style="background: #f5f5f5; padding: 16px; border-left: 3px solid #C4622D; margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Failed to send quote email:", error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
