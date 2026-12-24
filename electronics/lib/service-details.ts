// Per-service RFQ content: what to send for a quote, and short commercial FAQ.
// Readers are engineers and technical buyers: keep it short, no basics.
// Anything that is a MACV policy or capability is "..." until confirmed.

import type { Txt } from "@/lib/content"

export type Detail = {
  /** Files and information needed for an accurate quote */
  send: Txt[]
  faq: { q: string; a: Txt }[]
}

const nda = { q: "Có ký NDA không?", a: "Có. Chọn ô NDA trong form, MACV gửi NDA trước khi bạn chia sẻ file chi tiết." }

export const details: Record<string, Detail> = {
  "gia-cong-smt-pcba": {
    send: [
      "Gerber RS-274X / ODB++ (kèm lớp paste)",
      "BOM có MPN",
      "CPL / pick-and-place",
      "Assembly drawing: cực tính, DNP",
      "Số lượng: mẫu / mỗi đơn / năm",
      "Yêu cầu test, IPC class (nếu có)",
    ],
    faq: [
      { q: "Lead time?", a: "Mẫu 7–10 ngày làm việc khi đủ PCB và linh kiện; hàng loạt 3–5 tuần gồm mua linh kiện." },
      { q: "Trọn gói hay khách cấp linh kiện?", a: "Cả hai, hoặc cấp một phần. Đánh dấu trong BOM dòng nào bạn cấp." },
      nda,
    ],
  },
  "pcba-tron-goi": {
    send: [
      "Gerber / ODB++",
      "BOM có MPN, ghi rõ dòng cho phép thay thế",
      "CPL",
      "Spec PCB: số lớp, độ dày, finish (HASL / ENIG…), màu mask",
      "Số lượng mỗi đơn và mỗi năm",
      "Yêu cầu test",
    ],
    faq: [
      { q: "Báo giá mất bao lâu?", a: "3–5 ngày làm việc, do phải kiểm tra giá và tồn kho từng dòng BOM." },
      { q: "Linh kiện dư do MOQ thuộc về ai?", a: "Thuộc về bạn vì đã tính trong báo giá. Giao kèm lô hàng hoặc lưu kho cho đơn sau." },
      { q: "Đơn lặp lại có tính lại stencil, jig không?", a: "Không, trừ khi thiết kế thay đổi." },
      nda,
    ],
  },
  "pcba-khach-cap-linh-kien": {
    send: [
      "BOM có cột \"Khách cấp / MACV mua\"",
      "Gerber + CPL",
      "Linh kiện ưu tiên reel / tray; cut tape đủ dài cho feeder",
      "MSD còn nguyên túi MBB, gói hút ẩm và thẻ HIC",
      "Gửi dư hao hụt theo tỷ lệ MACV báo cho từng mã",
      "Phiếu giao hàng ghi mã và số lượng từng gói",
    ],
    faq: [
      { q: "Có nhận linh kiện rời không?", a: "Có, nhưng phải gắn tay nên chi phí và thời gian tăng." },
      { q: "Linh kiện khách cấp bị lỗi thì sao?", a: "Không thuộc bảo hành gia công. MACV báo ngay khi phát hiện ở IQC hoặc test." },
      { q: "Linh kiện dư xử lý thế nào?", a: "Trả kèm lô hàng, có báo cáo tiêu hao từng mã." },
      nda,
    ],
  },
  "lam-stencil-smt": {
    send: [
      "Gerber lớp top / bottom paste",
      "Độ dày (hoặc để MACV đề xuất)",
      "Khung: kích thước theo máy in, hoặc không khung",
      "Fiducial half-etch: có / không",
      "Số lượng",
    ],
    faq: [
      { q: "Bao lâu có stencil?", a: "24–48 giờ sau khi duyệt file, chưa tính vận chuyển." },
      { q: "Bo hai mặt có gộp một tấm được không?", a: "Được với hàng mẫu; sản xuất hàng loạt nên tách mỗi mặt một stencil." },
      { q: "Có tư vấn độ dày và aperture không?", a: "Có, theo linh kiện nhỏ nhất và lớn nhất trên bo." },
    ],
  },
  "thiet-ke-mach-dien-tu": {
    send: [
      "Mô tả chức năng / spec",
      "Kích thước, ràng buộc cơ khí (file vỏ nếu có)",
      "Nguồn cấp, giao tiếp, môi trường hoạt động",
      "Chứng nhận cần đạt (nếu có)",
      "Schematic / mạch cũ nếu là chỉnh sửa",
      "Số lượng dự kiến và giá BOM mục tiêu",
    ],
    faq: [
      { q: "Ai sở hữu file thiết kế?", a: "Bạn sở hữu toàn bộ, kể cả file gốc, sau khi thanh toán." },
      { q: "Có viết firmware không?", a: "Có, theo dự án. Mô tả yêu cầu firmware trong form." },
      { q: "Bàn giao file phần mềm gì?", a: "Altium Designer hoặc KiCad, hoặc theo phần mềm bạn đang dùng." },
      nda,
    ],
  },
  "mua-linh-kien-bom": {
    send: [
      "BOM: designator, số lượng, MPN, nhà sản xuất, package",
      "Cột cho phép thay thế / DNP",
      "Số lượng bo (hoặc số lượng từng mã)",
      "Ngày cần hàng",
      "Yêu cầu chứng từ (CO / CQ) nếu có",
    ],
    faq: [
      { q: "Báo giá mất bao lâu?", a: "2–3 ngày làm việc tùy số dòng BOM." },
      { q: "Có mua số lượng nhỏ không?", a: "Có; báo giá ghi rõ dòng nào bị MOQ / SPQ của nhà phân phối." },
      { q: "Có CO / CQ không?", a: "Có khi nhà phân phối cung cấp." },
      { q: "Có mua từ broker không?", a: "Chỉ khi hết nguồn chính hãng và bạn đồng ý bằng văn bản." },
    ],
  },
  "box-build-lap-rap-hoan-thien": {
    send: [
      "Golden sample",
      "BOM toàn sản phẩm: điện, cơ khí, bao bì",
      "Assembly drawing / exploded view",
      "Quy trình test, tiêu chí ngoại quan",
      "Yêu cầu nhãn, mã vạch, serial",
      "Số lượng mỗi đợt và mỗi năm",
    ],
    faq: [
      { q: "MOQ?", a: "Tùy sản phẩm, thường từ vài trăm sp mỗi đợt; lô pilot có thể nhỏ hơn." },
      { q: "Ai làm chứng nhận hợp quy?", a: "Chủ thương hiệu. MACV cung cấp mẫu và hồ sơ sản xuất để chứng nhận." },
      { q: "Có ép vỏ nhựa không?", a: "Có, ép tại xưởng: máy 250 tấn, shot 50–400 g, ABS, PC, PC+ABS, PA, POM, PP… (không nhận PVC)." },
      { q: "Ai làm khuôn?", a: "Bạn cấp khuôn, hoặc MACV làm khuôn qua đối tác theo bản vẽ của bạn." },
      { q: "Có lưu kho và giao hàng không?", a: "Có, giao theo lịch đến kho của bạn, trong nước và xuất khẩu." },
    ],
  },
}
