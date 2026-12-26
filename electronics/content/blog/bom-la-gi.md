---
title: "BOM là gì trong sản xuất điện tử? Cách lập BOM chuẩn"
description: "BOM là gì trong sản xuất điện tử? Các cột bắt buộc của BOM PCBA, phân biệt EBOM và MBOM, lỗi BOM hay gặp, cách xử lý linh kiện EOL, MOQ để báo giá nhanh."
slug: bom-la-gi
date: 2026-12-26
image: /blog/bom-la-gi/hero.jpg
image_alt: "Cuộn linh kiện SMD có nhãn ghi mã linh kiện, số lượng và mã lô"
image_credit: "Cuộn linh kiện SMD có nhãn ghi mã linh kiện, số lượng và mã lô: [ArnoldReinhold](https://commons.wikimedia.org/wiki/File:Surface_mount_electronic_parts_on_reels.agr.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), Wikimedia Commons (đã cắt)."
url: /blog/bom-la-gi
primary_keyword: bom là gì
secondary_keywords: [bom là gì trong sản xuất, bom trong sản xuất, bill of materials, bom linh kiện, file bom, mua linh kiện điện tử]
internal_links: [/mua-linh-kien-bom, /gia-cong-smt-pcba/pcba-tron-goi, /gia-cong-smt-pcba/pcba-khach-cap-linh-kien, /thiet-ke-mach-dien-tu, /bao-gia]
---

# BOM là gì trong sản xuất điện tử? Cách lập BOM chuẩn để báo giá PCBA

BOM (Bill of Materials) là danh mục vật tư: bảng liệt kê đầy đủ mọi linh kiện, vật liệu cần để sản xuất một sản phẩm, kèm mã, số lượng và vị trí sử dụng. Trong sản xuất điện tử, BOM là một trong ba file bắt buộc để báo giá và lắp ráp PCBA, cùng với Gerber và file tọa độ linh kiện (CPL).

Một BOM rõ ràng giúp báo giá nhanh, mua đúng linh kiện và tránh lỗi lắp ráp. Một BOM thiếu hoặc sai là nguyên nhân phổ biến nhất khiến báo giá bị chậm, phải hỏi đi hỏi lại, hoặc tệ hơn là lắp sai linh kiện.

> Lưu ý: "bom" còn được dùng với nghĩa khác, như "bom hàng" (đặt hàng rồi không nhận) hay BOM trong phần mềm ERP, kế toán sản xuất nói chung. Bài này nói về BOM trong sản xuất và gia công điện tử.

## BOM dùng để làm gì?

Trong một dự án PCBA, BOM được nhiều bộ phận dùng cùng lúc:

- Mua hàng: tra giá, tồn kho, lead time và đặt mua từng mã linh kiện.
- Kỹ thuật sản xuất: lập chương trình máy gắp đặt, gán linh kiện vào feeder, đối chiếu với file CPL.
- Kiểm tra đầu vào (IQC): đối chiếu linh kiện nhận về với mã, nhà sản xuất và package trong BOM.
- Kiểm tra chất lượng: xác nhận linh kiện đúng vị trí, đúng giá trị, đúng cực tính.
- Kế toán, giá thành: tính chi phí vật tư của một sản phẩm.

## EBOM và MBOM khác nhau thế nào?

- EBOM (Engineering BOM): BOM do kỹ sư thiết kế xuất ra, thường từ phần mềm thiết kế mạch như Altium Designer hay KiCad. EBOM mô tả sản phẩm theo thiết kế.
- MBOM (Manufacturing BOM): BOM dùng cho sản xuất. Ngoài linh kiện trong thiết kế, MBOM có thêm vật tư phục vụ lắp ráp như kem hàn, keo, nhãn, vỏ, ốc vít, bao bì, cùng thông tin về quy trình và tỷ lệ hao hụt.

Với gia công PCBA, khách hàng thường gửi EBOM. Đơn vị gia công sẽ chuyển thành MBOM nội bộ.

BOM cũng có thể chia theo cấp: BOM một cấp chỉ liệt kê linh kiện của một bo; BOM nhiều cấp (indented BOM) thể hiện sản phẩm hoàn chỉnh gồm nhiều cụm, ví dụ thành phẩm → PCBA chính, PCBA phụ, vỏ, cáp, bao bì. BOM nhiều cấp rất cần cho dự án [box build](/box-build-lap-rap-hoan-thien).

## Các cột bắt buộc trong BOM PCBA

Một BOM để báo giá và lắp ráp PCBA nên có tối thiểu các cột sau:

| Cột | Nội dung | Ví dụ |
|---|---|---|
| Item / STT | Số thứ tự dòng | 1 |
| Designator (Ref Des) | Ký hiệu vị trí trên bo, khớp với silkscreen và CPL | R1, R5, R12 |
| Quantity | Số lượng trên một bo, phải bằng số designator | 3 |
| Manufacturer | Nhà sản xuất linh kiện | Yageo |
| MPN | Mã linh kiện của nhà sản xuất (Manufacturer Part Number) | RC0603FR-0710KL |
| Description | Mô tả: giá trị, dung sai, điện áp, công suất | 10 kΩ ±1 % 1/10 W |
| Package / Footprint | Kích thước, kiểu vỏ | 0603 (inch) |
| Type | SMT / DIP / cơ khí | SMT |
| DNP | Đánh dấu vị trí không lắp (Do Not Place) | — |
| Alternates | Mã thay thế được phép (nếu có) | — |
| Notes | Ghi chú đặc biệt: cực tính, linh kiện chỉ định, khách cấp | Khách cấp |

### Vì sao MPN là cột quan trọng nhất?

Mô tả chung như "Tụ 10uF 0805" có hàng trăm mã khác nhau trên thị trường: khác điện áp, chất điện môi (X5R, X7R…), chiều cao, hãng. Nếu chỉ có mô tả, bên mua hàng phải đoán, và đoán sai có thể khiến mạch chạy khác thiết kế.

MPN xác định chính xác một linh kiện duy nhất. Với linh kiện thụ động phổ thông mà bạn cho phép dùng bất kỳ hãng nào đạt thông số, hãy ghi rõ "cho phép thay thế" cùng các thông số tối thiểu bắt buộc.

### Số lượng phải khớp với designator

Nếu dòng R1, R5, R12 ghi Quantity = 2, bên gia công sẽ phải hỏi lại. Hầu hết phần mềm thiết kế xuất BOM tự động khớp hai cột này. Lỗi thường xảy ra khi BOM bị sửa tay trong Excel.

## Ba file đi cùng BOM

BOM không đứng một mình. Để báo giá và lắp ráp PCBA chính xác, cần gửi kèm:

1. Gerber hoặc ODB++: hình ảnh các lớp PCB, gồm cả lớp paste để làm stencil.
2. CPL / pick-and-place / centroid: tọa độ X, Y, góc xoay và mặt lắp (top/bottom) của từng designator.
3. Assembly drawing: bản vẽ thể hiện cực tính, hướng linh kiện và các vị trí DNP.

Ba file này phải cùng một phiên bản (revision). BOM bản cũ đi với Gerber bản mới là lỗi rất phổ biến khi thiết kế được sửa nhiều lần.

## Lỗi BOM thường gặp

1. Thiếu MPN, chỉ có mô tả chung.
2. MPN sai chính tả hoặc thiếu hậu tố (đuôi mã chỉ kiểu đóng gói, dải nhiệt độ, chuẩn RoHS…).
3. Số lượng không khớp với designator.
4. Nhầm package inch và metric: "0603" inch (1.6 × 0.8 mm) và "0603" metric (0.6 × 0.3 mm) là hai linh kiện khác nhau.
5. Không đánh dấu DNP, khiến bên gia công mua và lắp linh kiện mà bạn không muốn lắp.
6. Linh kiện đã ngừng sản xuất (EOL / Obsolete) vẫn nằm trong BOM.
7. Linh kiện không có trên CPL (hoặc ngược lại): thường là connector, linh kiện DIP, linh kiện cơ khí bị bỏ sót.
8. Footprint trong thiết kế không khớp với MPN trong BOM.
9. Nhiều dòng trùng nhau cho cùng một MPN.

Phần lớn những lỗi này được phát hiện khi đơn vị gia công rà soát BOM và review DFM trước khi báo giá. Nhưng mỗi câu hỏi qua lại sẽ làm báo giá chậm thêm một đến vài ngày.

## Vòng đời linh kiện: Active, NRND, EOL

Mỗi linh kiện có một trạng thái vòng đời do nhà sản xuất công bố:

- Active: đang sản xuất bình thường.
- NRND (Not Recommended for New Designs): vẫn sản xuất nhưng không khuyến nghị cho thiết kế mới.
- EOL / Last Time Buy: sắp ngừng sản xuất, có hạn chót đặt hàng lần cuối.
- Obsolete: đã ngừng sản xuất.

Với sản phẩm dự kiến bán lâu năm, nên kiểm tra vòng đời linh kiện ngay khi thiết kế và trước mỗi đợt sản xuất lớn. Khi một linh kiện chuyển sang EOL, bạn có ba lựa chọn: mua dự trữ đủ cho vòng đời còn lại của sản phẩm, tìm mã thay thế tương đương chân và thông số, hoặc chỉnh sửa thiết kế. Dịch vụ [Thiết kế mạch điện tử](/thiet-ke-mach-dien-tu) của MACV hỗ trợ thay linh kiện EOL và tối ưu chi phí BOM.

## MOQ, SPQ và hao hụt: vì sao chi phí linh kiện cao hơn dự kiến?

Khi nhận báo giá linh kiện, nhiều người ngạc nhiên vì tổng tiền cao hơn "giá đơn vị × số lượng". Có ba lý do chính:

- MOQ (Minimum Order Quantity): số lượng đặt tối thiểu của nhà phân phối. Bo của bạn cần 100 con, nhưng MOQ là 1.000 con.
- SPQ (Standard Pack Quantity): quy cách đóng gói chuẩn, ví dụ một reel 5.000 con điện trở 0402. Mua lẻ dưới SPQ có thể đắt hơn hoặc phải cắt băng (cut tape).
- Hao hụt (attrition): máy gắp đặt có tỷ lệ rơi, hỏng linh kiện nhất định, nhất là với linh kiện nhỏ. Feeder cũng cần một đoạn băng dẫn đầu. Vì vậy số lượng mua luôn cao hơn số lượng lắp.

![Tụ điện SMD đóng trong băng linh kiện](/blog/bom-la-gi/bang-tu-smd.jpg)
^ Tụ điện SMD đóng trong băng linh kiện: [Filip Wahlberg](https://commons.wikimedia.org/wiki/File:SMD_capacitors_in_tape.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), Wikimedia Commons.

Một báo giá minh bạch sẽ tách từng dòng BOM, ghi rõ dòng nào bị MOQ/SPQ chi phối. Như vậy bạn có thể quyết định: chấp nhận, đổi mã, hay tự cấp dòng đó.

Linh kiện dư do MOQ thuộc về ai? Với dịch vụ [PCBA trọn gói](/gia-cong-smt-pcba/pcba-tron-goi) của MACV, phần linh kiện dư đã được tính trong báo giá nên thuộc về bạn. Phần dư được giao kèm lô hàng hoặc lưu kho cho đơn sau.

## Linh kiện chính hãng và rủi ro hàng giả

Linh kiện giả, linh kiện tái chế (remark, refurbished) là rủi ro có thật trong chuỗi cung ứng điện tử, nhất là khi linh kiện khan hàng. Cách giảm rủi ro:

- Mua từ nhà phân phối chính hãng (authorized distributor) của nhà sản xuất.
- Yêu cầu chứng từ lô hàng: hóa đơn, CO / CQ khi nhà phân phối cung cấp.
- Kiểm tra đầu vào (IQC): đối chiếu nhãn, mã lô, ngoại quan với datasheet.
- Chỉ mua từ broker khi hết nguồn chính hãng, và có sự đồng ý của chủ sản phẩm.

Đây cũng là chính sách của dịch vụ [Mua linh kiện BOM](/mua-linh-kien-bom) tại MACV: linh kiện từ nhà phân phối chính hãng, có chứng từ lô hàng, IQC trước khi giao. Chỉ mua từ broker khi hết nguồn chính hãng và bạn đồng ý bằng văn bản.

## Mẫu BOM gửi báo giá: checklist nhanh

Trước khi gửi BOM, hãy kiểm tra:

- [ ] Mỗi dòng đều có MPN và nhà sản xuất.
- [ ] Quantity khớp với số designator.
- [ ] Package ghi rõ hệ inch hay metric.
- [ ] Các vị trí DNP đã được đánh dấu.
- [ ] Có cột cho phép thay thế (Yes/No) cho từng dòng.
- [ ] Nếu khách cấp một phần linh kiện: có cột "Khách cấp / MACV mua".
- [ ] BOM, Gerber, CPL cùng revision.
- [ ] Ghi số lượng bo: mẫu, mỗi đơn, dự kiến mỗi năm.
- [ ] Ghi ngày cần hàng và yêu cầu chứng từ nếu có.

File Excel (.xlsx) hoặc CSV đều được. Nên tránh gửi BOM dạng PDF hoặc ảnh chụp, vì bên mua hàng phải nhập lại thủ công và dễ sai.

## Nếu bạn muốn tự cấp một phần linh kiện

Bạn có thể đã có sẵn một số linh kiện, hoặc phải dùng linh kiện chỉ định. Khi đó, chỉ cần thêm cột đánh dấu dòng nào bạn cấp, dòng nào để đơn vị gia công mua. Với dịch vụ [PCBA khách cấp linh kiện](/gia-cong-smt-pcba/pcba-khach-cap-linh-kien), MACV kiểm đếm và đối chiếu BOM khi nhận hàng, mua bổ sung các dòng còn thiếu, rồi trả linh kiện dư kèm báo cáo tiêu hao sau mỗi lô.

## Câu hỏi thường gặp về BOM

### BOM viết tắt của từ gì?

BOM là viết tắt của Bill of Materials, nghĩa là danh mục vật tư hoặc định mức vật tư.

### BOM trong sản xuất là gì?

Trong sản xuất, BOM là danh sách toàn bộ linh kiện, vật liệu và số lượng cần để làm ra một đơn vị sản phẩm. Đây là cơ sở để mua hàng, lập kế hoạch sản xuất và tính giá thành.

### BOM khác CPL thế nào?

BOM cho biết cần những linh kiện gì và bao nhiêu. CPL cho biết mỗi linh kiện đặt ở đâu trên bo (tọa độ, góc xoay, mặt lắp).

### Có cần ghi MPN cho điện trở, tụ phổ thông không?

Nên ghi. Nếu bạn chấp nhận nhiều hãng, hãy ghi MPN tham khảo, đánh dấu "cho phép thay thế" và nêu rõ thông số tối thiểu: giá trị, dung sai, điện áp, chất điện môi, package.

### Báo giá linh kiện theo BOM mất bao lâu?

Tùy số dòng BOM và độ hiếm của linh kiện. Tại MACV, báo giá mua linh kiện thường mất 2–3 ngày làm việc. Báo giá PCBA trọn gói mất 3–5 ngày làm việc, vì phải kiểm tra giá và tồn kho từng dòng.

## Gửi BOM để nhận báo giá từng dòng

Gửi BOM cùng Gerber, CPL và số lượng qua form [Yêu cầu báo giá](/bao-gia). MACV báo giá từng dòng BOM, kèm tồn kho, lead time và đề xuất mã thay thế cho linh kiện EOL hoặc long-lead. Mã thay thế chỉ được dùng khi bạn duyệt. Xem thêm dịch vụ [Mua linh kiện BOM](/mua-linh-kien-bom).
