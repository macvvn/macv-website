// Site-wide settings. Contact details are copied from www.macv.com.vn: confirm
// whether the electronics division uses the same ones.

// Approved and live: indexable by default. Set NEXT_PUBLIC_DRAFT_MODE=true only
// for a private preview (banner, noindex, robots.txt blocks crawlers).
export const isDraft = process.env.NEXT_PUBLIC_DRAFT_MODE === "true"

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://electronics.macv.com.vn"

export const site = {
  name: "MACV Electronics",
  legalName: "MACV Trading Service Import Export Company Limited",
  description:
    "MACV Electronics nhận gia công SMT – PCBA trọn gói hoặc khách cấp linh kiện, làm stencil SMT, thiết kế mạch điện tử, mua linh kiện theo BOM và box build lắp ráp thành phẩm tại TP. Hồ Chí Minh.",
  email: "sales.macv@gmail.com",
  phone: "+84 857 020202",
  phoneHref: "tel:+84857020202",
  address: "3 Bees Tower, 281 Nguyễn Văn Trỗi, TP. Hồ Chí Minh",
  merchandiseUrl: "https://www.macv.com.vn",
}
