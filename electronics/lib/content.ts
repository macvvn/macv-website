// All page copy for MACV Electronics lives here.
//
// A plain string is general copy. A value written as "..." is a DRAFT
// figure or claim about MACV's capability (machines, certifications, lead
// times, capacity...). It is highlighted in yellow on the preview site until
// MACV confirms it. To confirm: replace "x" with "x". To drop a claim
// MACV cannot back up: delete the line.

export type Txt = string | { c: string }

export type Service = {
  slug: string
  /** Slug of the parent service, for second-level pages */
  parent?: string
  code: string
  /** Name used in the menu and as page title */
  name: string
  /** One-line description shown under the name in the menu */
  navDesc?: string
  short: string
  intro: string
  includes: Txt[]
  specs: { label: string; value: Txt }[]
  fit: string
}

// ── Service tree (matches the site menu) ─────────────────────────────
// gia-cong-smt-pcba/
//   ├─ pcba-tron-goi/
//   └─ pcba-khach-cap-linh-kien/
// lam-stencil-smt/
// thiet-ke-mach-dien-tu/
// mua-linh-kien-bom/
// box-build-lap-rap-hoan-thien/

export const services: Service[] = [
  {
    slug: "gia-cong-smt-pcba",
    code: "SMT",
    name: "Gia công SMT – PCBA",
    navDesc: "Lắp ráp SMT/DIP",
    short: "SMT + DIP, một hoặc hai mặt, từ bo mẫu đến hàng loạt.",
    intro: "Lắp ráp PCBA theo Gerber, BOM và CPL của bạn. Chọn trọn gói hoặc khách cấp linh kiện.",
    includes: [
      "In kem hàn tự động + SPI",
      "2 máy gắn Panasonic NPM-W2, 206 feeder, 20 tray",
      "Linh kiện từ 0201 đến 120 × 90 mm, lắp hai mặt",
      "Reflow 10 vùng nhiệt",
      "AOI sau reflow",
      "DIP: 2 line hàn sóng + hàn tay, AOI sau hàn sóng",
    ],
    specs: [
      { label: "Linh kiện nhỏ nhất", value: "0201" },
      { label: "Kích thước bo", value: "50 × 50 – 400 × 340 mm" },
      { label: "Độ dày bo", value: "0.6 – 6 mm" },
    ],
    fit: "Bo điều khiển, nguồn, driver LED, IoT, cảm biến, bo đồ gia dụng.",
  },
  {
    slug: "pcba-tron-goi",
    parent: "gia-cong-smt-pcba",
    code: "TURNKEY",
    name: "PCBA trọn gói",
    navDesc: "MACV lo PCB, linh kiện và lắp ráp",
    short: "Gửi Gerber + BOM, nhận bo đã lắp và test. Một báo giá, một đầu mối.",
    intro: "MACV lo PCB, linh kiện, stencil, lắp ráp và test. Báo giá tách từng hạng mục để bạn đối chiếu.",
    includes: [
      "PCB qua nhà máy đối tác đã đánh giá",
      "Linh kiện từ nhà phân phối chính hãng",
      "Báo giá tách theo từng dòng BOM",
      "Đề xuất mã thay thế, chỉ dùng khi bạn duyệt",
      "Duyệt mẫu đầu trước khi chạy hàng loạt",
      "Giao kèm báo cáo kiểm tra",
    ],
    specs: [
      { label: "Bạn gửi", value: "Gerber + BOM + CPL" },
      { label: "MACV lo", value: "PCB, linh kiện, lắp ráp, test" },
      { label: "Mã thay thế", value: "Chỉ dùng khi bạn duyệt" },
    ],
    fit: "Team R&D, startup, đơn vừa và nhỏ không có bộ phận mua linh kiện.",
  },
  {
    slug: "pcba-khach-cap-linh-kien",
    parent: "gia-cong-smt-pcba",
    code: "CONSIGN",
    name: "PCBA khách cấp linh kiện",
    navDesc: "Khách cấp một phần hoặc toàn bộ linh kiện",
    short: "Bạn cấp toàn bộ hoặc một phần linh kiện; MACV lắp ráp và mua bổ sung phần thiếu.",
    intro: "Đánh dấu trong BOM dòng nào bạn cấp, MACV báo giá gia công và phần linh kiện còn lại.",
    includes: [
      "Kiểm đếm, đối chiếu BOM khi nhận hàng",
      "Mua bổ sung các dòng còn thiếu",
      "Báo cáo tiêu hao, trả linh kiện dư sau mỗi lô",
    ],
    specs: [
      { label: "Hình thức", value: "Cấp toàn bộ / cấp một phần" },
      { label: "Đóng gói nhận", value: "Reel, tray" },
      { label: "Linh kiện dư", value: "Trả lại, kèm báo cáo tiêu hao" },
    ],
    fit: "Doanh nghiệp đã có nguồn linh kiện hoặc dùng linh kiện chỉ định.",
  },
  {
    slug: "lam-stencil-smt",
    code: "STENCIL",
    name: "Làm stencil SMT",
    navDesc: "Stencil cắt laser cho in kem hàn",
    short: "Stencil cắt laser theo Gerber, có khung hoặc không khung.",
    intro: "Gửi lớp paste, chọn độ dày và khung. Dùng cho chuyền của bạn hoặc kèm dịch vụ PCBA.",
    includes: [
      "Inox cắt laser",
      "Độ dày 0.08–0.15 mm; step stencil theo yêu cầu",
      "Có khung theo máy in, hoặc không khung",
      "Điều chỉnh aperture theo linh kiện (area ratio ≥ 0.66, IPC-7525)",
      "Electropolish theo yêu cầu",
    ],
    specs: [
      { label: "Vật liệu", value: "Inox 304" },
      { label: "Độ dày", value: "0.08–0.15 mm" },
      { label: "Aperture", value: "Tối ưu theo IPC-7525" },
    ],
    fit: "Xưởng SMT, phòng R&D cần stencil nhanh.",
  },
  {
    slug: "thiet-ke-mach-dien-tu",
    code: "DESIGN",
    name: "Thiết kế mạch điện tử",
    navDesc: "Thiết kế mạch, layout PCB",
    short: "Schematic, layout PCB, BOM và hồ sơ sản xuất, có review DFM.",
    intro: "Thiết kế mới hoặc chỉnh sửa mạch có sẵn: thu nhỏ bo, giảm chi phí BOM, thay linh kiện EOL.",
    includes: [
      "Schematic",
      "Layout PCB 1–8 lớp",
      "Chọn linh kiện sẵn hàng, tối ưu chi phí BOM",
      "Review DFM / DFT",
      "Gerber, BOM, CPL, assembly drawing, STEP",
      "Làm mẫu, test và chỉnh sửa",
    ],
    specs: [
      { label: "Phần mềm", value: "Altium Designer, KiCad" },
      { label: "Số lớp", value: "1–8 lớp" },
      { label: "Bàn giao", value: "File gốc + hồ sơ sản xuất" },
    ],
    fit: "Sản phẩm mới, nâng cấp bo cũ, thay linh kiện ngừng sản xuất.",
  },
  {
    slug: "mua-linh-kien-bom",
    code: "BOM",
    name: "Mua linh kiện BOM",
    navDesc: "Mua linh kiện theo BOM",
    short: "Báo giá từng dòng BOM kèm tồn kho, lead time và mã thay thế.",
    intro: "Gửi BOM, nhận báo giá từng dòng. Mua riêng linh kiện hoặc kèm gia công PCBA.",
    includes: [
      "Báo giá theo dòng: giá theo số lượng, tồn kho, lead time",
      "Nhà phân phối chính hãng, có chứng từ lô hàng",
      "Đề xuất mã thay thế cho EOL / long-lead",
      "IQC trước khi giao",
      "Buffer stock cho đơn lặp lại",
      "Thủ tục nhập khẩu",
    ],
    specs: [
      { label: "Nguồn hàng", value: "Nhà phân phối chính hãng" },
      { label: "Chứng từ", value: "CO / CQ khi nhà phân phối cấp" },
      { label: "EOL / long-lead", value: "Đề xuất mã thay thế" },
    ],
    fit: "Doanh nghiệp cần một đầu mối mua linh kiện có hóa đơn, nguồn gốc rõ ràng.",
  },
  {
    slug: "box-build-lap-rap-hoan-thien",
    code: "BOX",
    name: "Box build",
    navDesc: "Lắp ráp thành phẩm hoàn chỉnh",
    short: "Từ PCBA đến sản phẩm đóng hộp: ép vỏ nhựa, lắp ráp, khắc laser, test, đóng gói.",
    intro: "PCBA, vỏ nhựa ép tại xưởng, lắp ráp, test và đóng gói. Một đầu mối chịu trách nhiệm thành phẩm.",
    includes: [
      "Ép vỏ nhựa tại xưởng: 2 máy 250 tấn, có robot gắp",
      "12 line lắp ráp, 2 line lắp linh kiện nhựa",
      "Line robot tự động (6 robot) cho sản phẩm ≤ 140 × 140 × 50 mm, ≤ 6 kg",
      "Khắc laser logo, serial, QR (fiber 20 W)",
      "Nhãn, hộp, thùng, pallet",
    ],
    specs: [
      { label: "Line lắp ráp", value: "12" },
      { label: "Ép nhựa", value: "2 × 250 tấn" },
      { label: "Khắc laser", value: "4 máy fiber 20 W" },
    ],
    fit: "Thiết bị đo, công tơ điện tử, IoT, sạc, điện tử tiêu dùng, đồ điện gia dụng.",
  },
]

export const serviceHref = (s: Service) => (s.parent ? `/${s.parent}/${s.slug}` : `/${s.slug}`)
export const topServices = services.filter((s) => !s.parent)
export const childServices = (slug: string) => services.filter((s) => s.parent === slug)

// ── Other pages ──────────────────────────────────────────────────────

export const pages = {
  capabilities: { href: "/nang-luc-san-xuat", label: "Năng lực sản xuất" },
  about: { href: "/gioi-thieu", label: "Giới thiệu" },
  rfq: { href: "/bao-gia", label: "Yêu cầu báo giá" },
  blog: { href: "/blog", label: "Blogs" },
}

export const stats: { value: string; unit?: string; label: string }[] = [
  { value: "0201", label: "Linh kiện nhỏ nhất" },
  { value: "12", unit: "line", label: "Lắp ráp thành phẩm" },
  { value: "250", unit: "tấn", label: "Ép vỏ nhựa tại xưởng" },
  { value: "12.600", unit: "m²", label: "Nhà xưởng" },
]

export const process: { step: string; title: string; text: Txt }[] = [
  { step: "01", title: "Gửi RFQ", text: "Gerber, BOM, CPL, số lượng." },
  { step: "02", title: "Review DFM", text: "Kỹ sư phản hồi câu hỏi và rủi ro." },
  { step: "03", title: "Báo giá", text: "Tách PCB, linh kiện, gia công, stencil, test." },
  { step: "04", title: "Mẫu đầu", text: "Bạn duyệt trước khi chạy hàng loạt." },
  { step: "05", title: "Sản xuất", text: "SMT, DIP, lắp ráp, kiểm tra." },
  { step: "06", title: "Giao hàng", text: "Kèm báo cáo test, trong nước hoặc xuất khẩu." },
]

// Figures below come from the factory profile (Dec 2026). Plain strings are
// backed by that profile; { c } items still need MACV to confirm.
export const capabilityGroups: { title: string; rows: { label: string; value: Txt }[] }[] = [
  {
    title: "Lắp ráp SMT",
    rows: [
      { label: "Số line SMT", value: "1" },
      { label: "Máy in kem hàn", value: "Tự động, GKG G5" },
      { label: "Kiểm tra kem hàn", value: "SPI, Sinic-Tek InSPIre-510" },
      { label: "Máy gắn linh kiện", value: "2 × Panasonic NPM-W2" },
      // Profile lists 70,000 CPH in the NPM-W2 spec column (a datasheet,
      // theoretical figure). Do not claim it as real line throughput.
      { label: "Tốc độ gắn", value: "Đến 70.000 CPH / máy" },
      { label: "Feeder / tray", value: "206 feeder, 20 tray" },
      { label: "Linh kiện", value: "0201 đến 120 × 90 mm" },
      { label: "Kích thước bo", value: "50 × 50 đến 400 × 340 mm" },
      { label: "Độ dày bo", value: "0.6 đến 6 mm" },
      { label: "Reflow", value: "10 vùng nhiệt" },
      { label: "AOI sau reflow", value: "Có" },
      { label: "Lắp hai mặt", value: "Có" },
    ],
  },
  {
    title: "DIP",
    rows: [
      { label: "Số line DIP", value: "2" },
      { label: "Hàn sóng", value: "Chiều rộng bo 50 – 350 mm" },
      { label: "Hàn tay", value: "Có" },
      { label: "AOI sau hàn sóng", value: "1 line" },
    ],
  },
  {
    title: "Lắp ráp thành phẩm",
    rows: [
      { label: "Line lắp ráp", value: "12" },
      { label: "Line robot tự động", value: "6 robot · sp ≤ 140 × 140 × 50 mm, ≤ 6 kg" },
      { label: "Line lắp linh kiện nhựa", value: "2" },
      { label: "Khắc laser", value: "4 máy fiber 20 W" },
    ],
  },
  {
    title: "Ép nhựa",
    rows: [
      { label: "Máy ép", value: "2 × 250 tấn, robot gắp servo" },
      { label: "Khối lượng shot", value: "50 – 400 g (sản phẩm + cuống keo)" },
      { label: "Độ dày khuôn", value: "220 – 580 mm" },
      { label: "Kích thước khuôn tối thiểu", value: "400 × 400 mm" },
      { label: "Nhựa", value: "ABS, PC, PC+ABS, PA, POM, TPE, AS, PMMA, PS, PEI (Ultem), MABS, PE, PP" },
      { label: "Không nhận", value: "PVC" },
    ],
  },
  {
    title: "Kiểm tra",
    rows: [
      { label: "IQC", value: "Phòng kiểm tra đầu vào riêng" },
      { label: "SPI / AOI", value: "Trên line SMT và DIP" },
      { label: "Đo quang phổ", value: "Có" },
      { label: "Test độ bền LED", value: "Có" },
      { label: "Sửa lỗi, bảo hành", value: "Phòng riêng" },
      { label: "Khu thành phẩm", value: "Sàn epoxy chống tĩnh điện" },
    ],
  },
  {
    title: "Nhà xưởng & thời gian",
    rows: [
      { label: "Diện tích sàn", value: "12.600 m²" },
      { label: "Kho", value: "2.520 m²" },
      { label: "Hàng mẫu", value: "7–10 ngày làm việc" },
      { label: "Hàng loạt", value: "3–5 tuần, gồm mua linh kiện" },
      { label: "Công suất tháng", value: "Tùy mặt hàng" },
    ],
  },
]

export const qualityStages: { code: string; title: string; text: Txt }[] = [
  { code: "IQC", title: "Kiểm tra đầu vào", text: "Linh kiện và PCB được đối chiếu với BOM, datasheet và lô hàng trước khi nhập kho." },
  { code: "IPQC", title: "Kiểm tra trong quá trình", text: "SPI, kiểm tra mẫu đầu và AOI trên từng chuyền; lỗi được ghi nhận và truy nguyên nhân." },
  { code: "FQC", title: "Kiểm tra thành phẩm", text: "Test chức năng theo quy trình của bạn, kiểm tra ngoại quan và đóng gói." },
  { code: "OQC", title: "Kiểm tra xuất hàng", text: "Lấy mẫu theo AQL cho từng lô, gửi kèm báo cáo test và hồ sơ truy xuất." },
]

export const industries = [
  { name: "Điện gia dụng", text: "Bo điều khiển, driver động cơ, mạch nhiệt và lắp ráp hoàn chỉnh đồ gia dụng." },
  { name: "Điện tử tiêu dùng", text: "Sạc, thiết bị âm thanh, thiết bị chăm sóc cá nhân và phụ kiện." },
  { name: "Nhà thông minh & IoT", text: "Module Wi-Fi / BLE, cảm biến, gateway và thiết bị kết nối." },
  { name: "Chiếu sáng", text: "Driver LED, bo đèn và mạch điều khiển chiếu sáng." },
  { name: "Điện tử công suất", text: "Bộ nguồn, adapter, sạc pin và mạch BMS." },
  { name: "Thiết bị đo & công tơ điện", text: "Bo công tơ điện tử 1 pha / 3 pha, bo nguồn, module RF và Bluetooth." },
]

export const whyMacv: { title: string; text: Txt }[] = [
  { title: "Một đầu mối", text: "Từ thiết kế, PCBA, ép vỏ nhựa đến thành phẩm đóng hộp." },
  { title: "Review DFM", text: "Kèm mỗi báo giá, không tính phí." },
  { title: "Sản xuất tại Việt Nam", text: "Hàng xuất khẩu có thể hưởng ưu đãi EVFTA, CPTPP, RCEP nếu đáp ứng quy tắc xuất xứ." },
  { title: "Gần 30 năm sản xuất", text: "Đang sản xuất hàng loạt bo công tơ điện tử, bo nguồn, module RF và Bluetooth." },
]
