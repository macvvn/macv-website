---
title: "SMT là gì? Quy trình gắn linh kiện bề mặt từng bước"
description: "SMT là gì? Tìm hiểu công nghệ gắn linh kiện bề mặt, so sánh SMT và DIP, quy trình in kem hàn, gắp đặt, reflow, AOI và những lỗi hàn SMT thường gặp nhất."
slug: smt-la-gi
date: 2026-12-26
image: /blog/smt-la-gi/hero.jpg
image_alt: "Đầu gắp của máy SMT đặt linh kiện lên bo mạch"
image_credit: "Đầu gắp của máy SMT đặt linh kiện lên bo mạch: [Shixart1985](https://commons.wikimedia.org/wiki/File:Machine_places_components_on_a_circuit_board_during_manufacturing_in_a_factory_environment.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0), Wikimedia Commons (đã cắt)."
url: /blog/smt-la-gi
primary_keyword: smt là gì
secondary_keywords: [quy trình smt, smt và dip là gì, linh kiện smd, smd là gì, hàn reflow, gia công smt]
internal_links: [/gia-cong-smt-pcba, /lam-stencil-smt, /nang-luc-san-xuat, /gia-cong-smt-pcba/pcba-khach-cap-linh-kien, /bao-gia]
---

# SMT là gì? Quy trình gắn linh kiện bề mặt từng bước

SMT (Surface Mount Technology) là công nghệ gắn linh kiện bề mặt: linh kiện được đặt và hàn trực tiếp lên pad trên bề mặt PCB, không cần cắm chân xuyên qua lỗ. Hiện nay, SMT là phương pháp chính để lắp ráp hầu hết bo mạch điện tử, từ module IoT đến bo nguồn và bo điều khiển đồ gia dụng.

Bài viết giải thích SMT hoạt động thế nào, khác DIP ra sao, và đi qua từng bước của một quy trình SMT tiêu chuẩn. Phần cuối liệt kê các lỗi hàn thường gặp và cách thiết kế để hạn chế chúng.

## SMT, SMD và PCBA: phân biệt nhanh

- SMT là công nghệ (cách lắp ráp).
- SMD (Surface Mount Device) là linh kiện dán bề mặt, ví dụ điện trở 0603, tụ 0402, IC QFN, BGA.
- PCBA là sản phẩm: bo mạch đã được lắp linh kiện xong.

Trong nhà máy, "bộ phận SMT" thường là khu vực đặt dây chuyền SMT, gồm máy in kem hàn, máy gắp đặt, lò reflow và máy kiểm tra.

## SMT và DIP khác nhau thế nào?

DIP (hay THT, Through-Hole Technology) là cách lắp linh kiện có chân cắm xuyên qua lỗ trên PCB, rồi hàn ở mặt dưới bằng hàn sóng, hàn chọn lọc hoặc hàn tay.

| Tiêu chí | SMT | DIP / THT |
|---|---|---|
| Cách lắp | Đặt lên pad trên bề mặt | Cắm chân xuyên lỗ |
| Kích thước linh kiện | Rất nhỏ, đến 0201 hoặc nhỏ hơn | Lớn hơn |
| Mật độ | Cao, lắp được cả hai mặt | Thấp hơn |
| Tự động hóa | Gần như hoàn toàn | Nhiều công đoạn cắm tay |
| Phương pháp hàn | Reflow | Hàn sóng, hàn chọn lọc, hàn tay |
| Độ bền cơ khí | Tốt với linh kiện nhỏ | Tốt hơn cho linh kiện chịu lực |

Trên thực tế, nhiều bo dùng cả hai. Phần lớn linh kiện được lắp bằng SMT. Những linh kiện chịu lực hoặc công suất lớn như cọc đấu dây, biến áp, relay, tụ hóa lớn, connector vẫn dùng chân cắm DIP. Đó là lý do người ta hay tìm "SMT và DIP là gì": hai công đoạn này thường nằm trong cùng một quy trình lắp ráp PCBA.

## Kích thước linh kiện SMD phổ biến

Linh kiện thụ động (điện trở, tụ) dùng mã kích thước theo inch. Bảng dưới đây quy đổi sang mm (kích thước danh định):

| Mã inch | Mã metric | Kích thước (mm) |
|---|---|---|
| 0201 | 0603 | 0.6 × 0.3 |
| 0402 | 1005 | 1.0 × 0.5 |
| 0603 | 1608 | 1.6 × 0.8 |
| 0805 | 2012 | 2.0 × 1.25 |
| 1206 | 3216 | 3.2 × 1.6 |

Lưu ý: "0603" theo inch và "0603" theo metric là hai kích thước khác nhau. BOM nên ghi rõ hệ đơn vị hoặc ghi MPN để tránh nhầm.

Với IC, các package SMD thường gặp gồm SOT-23, SOIC, TSSOP, QFP (chân hai bên hoặc bốn bên), QFN (pad dưới thân, không chân), và BGA (bi hàn dưới thân).

## Quy trình SMT tiêu chuẩn

Một quy trình SMT cho bo một mặt thường gồm các bước sau.

### Bước 0: Chuẩn bị trước khi lên line

- Kiểm tra file: đối chiếu Gerber, BOM và file CPL (tọa độ linh kiện), xác nhận cực tính và các vị trí không lắp (DNP).
- Chuẩn bị stencil: tấm inox cắt laser theo lớp paste của Gerber. Xem thêm: [Làm stencil SMT](/lam-stencil-smt).
- Lập chương trình máy gắp đặt từ file CPL, gán linh kiện vào feeder.
- Kiểm tra linh kiện đầu vào (IQC), gồm cả việc xử lý linh kiện nhạy ẩm (MSD) theo IPC/JEDEC J-STD-033. Với linh kiện MSL 3, thời gian được phép để ngoài túi chống ẩm là 168 giờ ở điều kiện ≤ 30 °C / 60 %RH. Quá thời gian đó, linh kiện phải được sấy trước khi hàn.

### Bước 1: In kem hàn

Kem hàn (solder paste) là hỗn hợp bột hợp kim hàn và chất trợ hàn (flux). Máy in đặt stencil lên PCB, rồi dao gạt (squeegee) ép kem qua các lỗ của stencil xuống pad.

![Kem hàn đã được in lên các pad của PCB](/blog/smt-la-gi/kem-han.jpg)
^ Kem hàn đã được in lên các pad của PCB: [Ossewa](https://commons.wikimedia.org/wiki/File:Solder_Paste_Printed_on_a_PCB.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0), Wikimedia Commons.

Đây là bước gây ra phần lớn lỗi SMT, nên các thông số sau rất quan trọng:

- Độ dày stencil và kích thước lỗ (aperture). Theo IPC-7525, tỷ lệ diện tích (area ratio) nên ≥ 0.66 để kem nhả tốt.
- Tốc độ và áp lực dao gạt, tốc độ tách stencil.
- Tần suất lau stencil.
- Loại kem: hợp kim không chì phổ biến là SAC305 (Sn96.5 / Ag3.0 / Cu0.5), nhiệt độ nóng chảy khoảng 217–220 °C. Kích cỡ bột (Type 3, 4, 5…) chọn theo linh kiện nhỏ nhất trên bo.

Kem hàn thường được bảo quản lạnh và phải để về nhiệt độ phòng trước khi mở hộp. Hãy theo hướng dẫn của nhà sản xuất kem.

### Bước 2: Kiểm tra kem hàn (SPI)

Máy SPI (Solder Paste Inspection) đo thể tích, diện tích, chiều cao và độ lệch của kem trên từng pad. Lỗi in được phát hiện trước khi đặt linh kiện, nên chỉ cần lau sạch bo và in lại. Bỏ qua SPI thì cùng lỗi đó chỉ lộ ra sau reflow, lúc sửa đã tốn kém hơn nhiều.

### Bước 3: Gắp đặt linh kiện (pick and place)

Máy gắp đặt dùng đầu hút chân không lấy linh kiện từ feeder (dạng reel), tray hoặc ống, nhận diện bằng camera rồi đặt đúng tọa độ và góc xoay lên pad. Fiducial trên PCB giúp máy căn chỉnh vị trí bo.

Line thường có nhiều máy nối tiếp: máy tốc độ cao cho linh kiện thụ động nhỏ, máy đa năng cho IC lớn, BGA và connector.

### Bước 4: Hàn reflow

Bo đi qua lò reflow có nhiều vùng nhiệt. Biên dạng nhiệt (profile) thường gồm bốn giai đoạn:

1. Gia nhiệt (preheat): nâng nhiệt từ từ để tránh sốc nhiệt cho linh kiện.
2. Ngâm nhiệt (soak): cân bằng nhiệt trên toàn bo và kích hoạt flux.
3. Reflow: vượt nhiệt độ nóng chảy của hợp kim để thiếc chảy và tạo mối hàn. Với SAC305, nhiệt độ đỉnh thường nằm trong khoảng 235–250 °C. Giá trị chính xác lấy theo datasheet của kem hàn và giới hạn nhiệt của linh kiện.
4. Làm nguội: đông đặc mối hàn với tốc độ được kiểm soát.

Mỗi sản phẩm mới nên được đo profile thực tế bằng cặp nhiệt gắn lên bo, nhất là bo dày, bo nhiều đồng hoặc có linh kiện lớn hút nhiệt. Lò càng nhiều vùng nhiệt thì việc tinh chỉnh profile càng linh hoạt.

### Bước 5: Kiểm tra quang học tự động (AOI)

Máy AOI chụp ảnh bo và so với chuẩn để phát hiện thiếu linh kiện, lệch, sai cực, dựng đứng (tombstone), chạm thiếc, thiếu thiếc. AOI không nhìn được mối hàn nằm dưới thân linh kiện như BGA hoặc pad nhiệt của QFN. Những mối hàn này cần kiểm tra bằng X-ray.

![IC dạng BGA trên bo mạch, không nhìn thấy mối hàn từ phía trên](/blog/smt-la-gi/bga.jpg)
^ IC dạng BGA trên bo mạch, không nhìn thấy mối hàn từ phía trên: [F5onr](https://commons.wikimedia.org/wiki/File:BGA_(ball_grid_array).jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), Wikimedia Commons.

### Bước 6: Sửa lỗi và công đoạn tiếp theo

Bo lỗi được kỹ thuật viên sửa và kiểm tra lại. Tiếp theo, tùy sản phẩm:

- Bo hai mặt: lật bo và lặp lại từ bước 1 cho mặt thứ hai. Thông thường mặt có linh kiện nhỏ, nhẹ được làm trước.
- Bo có linh kiện DIP: chuyển sang cắm linh kiện, hàn sóng hoặc hàn tay.
- Test chức năng (FCT), ICT, nạp firmware, phủ keo bảo vệ (conformal coating) nếu có yêu cầu.

Tiêu chí chấp nhận mối hàn và ngoại quan PCBA thường theo IPC-A-610, với 3 cấp từ Class 1 đến Class 3.

## Các lỗi hàn SMT thường gặp

| Lỗi | Biểu hiện | Nguyên nhân thường gặp |
|---|---|---|
| Chạm thiếc (bridging) | Thiếc nối hai chân cạnh nhau | Kem quá nhiều, stencil dày, pad sát nhau |
| Thiếu thiếc | Mối hàn nhỏ, không đủ ướt | Aperture nhỏ, kem nhả kém, stencil bẩn |
| Dựng đứng (tombstoning) | Linh kiện nhỏ đứng lên một đầu | Hai pad nhận nhiệt không đều, pad không cân |
| Bi thiếc (solder ball) | Hạt thiếc nhỏ quanh linh kiện | Kem hút ẩm, in lệch, profile không phù hợp |
| Void | Lỗ rỗng trong mối hàn | Thoát khí kém, pad nhiệt lớn không chia ô |
| Head-in-pillow | Bi BGA không hòa với kem | Cong vênh khi gia nhiệt, oxy hóa |
| Lệch linh kiện | Linh kiện lệch khỏi pad | Sai tọa độ CPL, kem không đủ giữ |

Phần lớn các lỗi này có thể giảm ngay từ khâu thiết kế: footprint đúng chuẩn, pad cân đối cho linh kiện hai đầu, chia ô aperture cho pad nhiệt lớn, đủ khoảng cách giữa linh kiện, có fiducial và rail để ghép panel.

## Khi nào nên thuê gia công SMT?

Đầu tư một line SMT gồm máy in, SPI, máy gắp đặt, lò reflow và AOI cần vốn lớn và đội kỹ thuật vận hành. Thuê gia công SMT hợp lý khi:

- Sản lượng chưa đủ để chạy line liên tục.
- Cần nhiều loại sản phẩm, mỗi loại số lượng vừa và nhỏ.
- Muốn dùng thiết bị SPI, AOI mà không phải tự đầu tư.
- Cần một đơn vị lo cả mua linh kiện, PCB và test.

## Gia công SMT tại MACV

MACV nhận gia công SMT và DIP, một hoặc hai mặt, từ bo mẫu đến hàng loạt. Line SMT gồm máy in kem hàn tự động, SPI, hai máy gắp đặt Panasonic NPM-W2, lò reflow 10 vùng nhiệt và AOI sau reflow. Line nhận linh kiện từ 0201 đến 120 × 90 mm, bo 50 × 50 – 400 × 340 mm, dày 0.6 – 6 mm. Phần DIP có 2 line hàn sóng và hàn tay. Chi tiết thiết bị xem tại [Năng lực sản xuất](/nang-luc-san-xuat).

Bạn có thể chọn [PCBA trọn gói](/gia-cong-smt-pcba/pcba-tron-goi), [khách cấp linh kiện](/gia-cong-smt-pcba/pcba-khach-cap-linh-kien), hoặc cấp một phần linh kiện. Xem tổng quan dịch vụ tại [Gia công SMT – PCBA](/gia-cong-smt-pcba).

## Câu hỏi thường gặp về SMT

### SMT viết tắt của từ gì?

SMT là viết tắt của Surface Mount Technology, nghĩa là công nghệ gắn (dán) linh kiện bề mặt.

### SMT là bộ phận gì trong nhà máy?

Trong nhà máy điện tử, bộ phận SMT là khu vực vận hành dây chuyền lắp linh kiện dán bề mặt: in kem hàn, gắp đặt, reflow và kiểm tra.

### SMT và SMD khác nhau thế nào?

SMT là công nghệ lắp ráp, còn SMD là linh kiện dùng cho công nghệ đó.

### Bo có cả linh kiện SMT và DIP thì làm thế nào?

Thông thường bo được lắp SMT trước, sau đó cắm linh kiện DIP và hàn bằng hàn sóng, hàn chọn lọc hoặc hàn tay.

### Cần gửi gì để báo giá gia công SMT?

Gerber (có lớp paste), BOM có MPN, file CPL, assembly drawing ghi cực tính và DNP, số lượng, cùng yêu cầu test hoặc IPC class nếu có.

## Gửi yêu cầu báo giá gia công SMT

Gửi Gerber, BOM, CPL và số lượng qua form [Yêu cầu báo giá](/bao-gia). Mỗi báo giá đều kèm review DFM. Kỹ sư sẽ phản hồi các rủi ro như footprint, pad, panel hay linh kiện khó mua trước khi bạn chốt đơn.
