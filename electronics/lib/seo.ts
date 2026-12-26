import type { Metadata } from "next"

// Per-page SEO. Titles are 50–55 characters and descriptions 150–155 characters
// (checked with a script, Dec 2026). Titles are absolute: the layout template
// does not append anything. Only confirmed facts; production is "Việt Nam",
// never the factory location.

export const seo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Gia công SMT – PCBA và box build tại Việt Nam | MACV",
    description: "Gia công SMT – PCBA trọn gói hoặc khách cấp linh kiện, linh kiện tới 0201, SPI và AOI trên line, lắp ráp thành phẩm. Gửi Gerber và BOM để nhận báo giá.",
  },
  "/gia-cong-smt-pcba": {
    title: "Gia công SMT – PCBA từ bo mẫu đến hàng loạt | MACV",
    description: "Gia công SMT – PCBA một hoặc hai mặt, linh kiện tới 0201, bo 50×50 đến 400×340 mm, SPI và AOI trên line, hàn sóng DIP. Gửi Gerber, BOM để nhận báo giá.",
  },
  "/gia-cong-smt-pcba/pcba-tron-goi": {
    title: "PCBA trọn gói: PCB, linh kiện, lắp ráp và test | MACV",
    description: "PCBA trọn gói: gửi Gerber và BOM, MACV lo PCB, mua linh kiện, lắp ráp SMT, DIP và kiểm tra. Báo giá tách từng dòng BOM, duyệt mẫu đầu trước khi chạy loạt.",
  },
  "/gia-cong-smt-pcba/pcba-khach-cap-linh-kien": {
    title: "Gia công PCBA khách cấp linh kiện (consign) | MACV",
    description: "Gia công PCBA khách cấp toàn bộ hoặc một phần linh kiện. MACV kiểm đếm, đối chiếu BOM, mua bổ sung dòng còn thiếu, lắp ráp và trả linh kiện dư kèm báo cáo.",
  },
  "/lam-stencil-smt": {
    title: "Làm stencil SMT cắt laser, có khung hoặc không | MACV",
    description: "Làm stencil SMT cắt laser theo file Gerber, inox 304, độ dày 0.08–0.15 mm, có khung theo máy in hoặc không khung, tối ưu aperture theo tiêu chuẩn IPC-7525.",
  },
  "/thiet-ke-mach-dien-tu": {
    title: "Thiết kế mạch điện tử, layout PCB từ 1 đến 8 lớp | MACV",
    description: "Thiết kế mạch điện tử: schematic, layout PCB 1–8 lớp trên Altium Designer hoặc KiCad, review DFM, bàn giao file gốc cùng hồ sơ sản xuất, sẵn sàng gia công.",
  },
  "/mua-linh-kien-bom": {
    title: "Mua linh kiện điện tử theo BOM chính hãng, CO/CQ | MACV",
    description: "Mua linh kiện điện tử theo BOM từ nhà phân phối chính hãng: báo giá từng dòng kèm tồn kho và lead time, đề xuất mã thay thế cho EOL, có CO/CQ khi được cấp.",
  },
  "/box-build-lap-rap-hoan-thien": {
    title: "Box build: lắp ráp thành phẩm điện tử trọn gói | MACV",
    description: "Box build từ PCBA đến sản phẩm đóng hộp: ép vỏ nhựa 250 tấn, 12 line lắp ráp, line robot, khắc laser fiber, test và đóng gói. Một đầu mối cho thành phẩm.",
  },
  "/nang-luc-san-xuat": {
    title: "Năng lực sản xuất: SMT, DIP, ép nhựa, lắp ráp | MACV",
    description: "Năng lực sản xuất: line SMT có SPI, 2 máy Panasonic NPM-W2, reflow 10 vùng, AOI; 2 line hàn sóng; ép nhựa 2×250 tấn; 12 line lắp ráp. Thông số để báo giá.",
  },
  "/gioi-thieu": {
    title: "Về MACV Electronics: gần 30 năm kinh nghiệm sản xuất",
    description: "Gần 30 năm kinh nghiệm sản xuất điện tử, nhà xưởng 12.600 m²: line SMT có SPI và AOI, 2 line hàn sóng, ép nhựa 250 tấn, 12 line lắp ráp, bốn chốt kiểm tra.",
  },
  "/blog": {
    title: "Blog kỹ thuật SMT, PCBA và sản xuất điện tử | MACV",
    description: "Kiến thức kỹ thuật cho kỹ sư và người mua hàng: PCB, SMT, dây chuyền SMT, BOM, chống tĩnh điện ESD và kinh nghiệm chuẩn bị file để gia công PCBA nhanh.",
  },
  "/bao-gia": {
    title: "Yêu cầu báo giá gia công SMT – PCBA, box build | MACV",
    description: "Gửi Gerber, BOM, file pick-and-place và số lượng để nhận báo giá gia công SMT – PCBA, stencil, thiết kế mạch, mua linh kiện BOM hoặc box build từ MACV.",
  },
}

// Share image for every page: 1200×630, rendered from the site's own look.
export const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: "MACV Electronics: gia công SMT – PCBA và box build" }

export function pageMeta(path: string): Metadata {
  const m = seo[path]
  if (!m) return {}
  return metaFor(path, m.title, m.description)
}

export function metaFor(
  path: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
  image: { url: string; alt: string; width?: number; height?: number } = ogImage
): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    // Page-level openGraph replaces the layout one, so repeat the shared fields.
    openGraph: { title, description, url: path, type, siteName: "MACV Electronics", locale: "vi_VN", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  }
}
