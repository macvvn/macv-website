---
title: "Dây chuyền SMT gồm những máy gì? Chức năng từng máy"
description: "Dây chuyền SMT gồm những máy nào: loader, máy in kem hàn, SPI, máy gắp đặt, lò reflow, AOI. Chức năng từng máy, thiết bị phụ trợ và cách đánh giá một line."
slug: day-chuyen-smt
date: 2026-12-26
image: /factory/line-smt.jpg
image_alt: "Line SMT gồm máy in kem hàn, SPI, hai máy gắp đặt và lò reflow"
url: /blog/day-chuyen-smt
primary_keyword: dây chuyền smt
secondary_keywords: [line smt, máy smt, máy gắp đặt linh kiện, lò reflow, máy aoi, máy spi]
internal_links: [/nang-luc-san-xuat, /gia-cong-smt-pcba, /lam-stencil-smt, /bao-gia]
---

# Dây chuyền SMT gồm những máy gì? Chức năng của từng máy

Dây chuyền SMT (line SMT) là chuỗi máy nối với nhau bằng băng tải, biến một tấm PCB trần thành bo mạch đã được gắn và hàn linh kiện dán bề mặt. Một line tiêu chuẩn gồm: máy cấp bo, máy in kem hàn, máy kiểm tra kem hàn (SPI), một hoặc nhiều máy gắp đặt, lò reflow, máy kiểm tra quang học (AOI) và máy nhận bo.

Bài viết đi lần lượt qua từng máy theo đúng thứ tự trên line: máy đó làm gì, ảnh hưởng thế nào đến chất lượng, và cần hỏi gì khi đánh giá năng lực SMT của một đơn vị gia công. Nếu bạn chưa nắm khái niệm SMT, đọc trước bài [SMT là gì](/blog/smt-la-gi).

## Sơ đồ một dây chuyền SMT tiêu chuẩn

```
Loader → Máy in kem hàn → SPI → Máy gắp đặt 1 → Máy gắp đặt 2 → Lò reflow → AOI → Unloader
```

Thứ tự này phản ánh đúng quy trình: in kem → kiểm tra kem → đặt linh kiện → hàn → kiểm tra mối hàn. Mỗi máy kiểm tra được đặt ngay sau công đoạn có nhiều rủi ro nhất, để lỗi được phát hiện càng sớm càng tốt.

Ví dụ thực tế, line SMT MACV sử dụng có cấu hình:

| Vị trí | Máy | Thiết bị |
|---|---|---|
| 1 | Loader | Nạp PCB vào line |
| 2 | Máy in kem hàn | GKG G5, bo 50 × 50 – 400 × 340 mm |
| 3 | SPI | Sinic-Tek InSPIre-510 |
| 4 | Máy gắp đặt 1 | Panasonic NPM-W2 |
| 5 | Máy gắp đặt 2 | Panasonic NPM-W2 |
| 6 | Lò reflow | JT TEA-1000, 10 vùng nhiệt |
| 7 | AOI | Magic Ray V5000H |
| 8 | Unloader | Nhận bo cuối line |

Phần dưới giải thích từng vị trí.

## 1. Loader: máy cấp bo

Loader chứa PCB trong magazine (giá đựng bo) hoặc chồng bo, rồi đẩy từng tấm vào băng tải với nhịp ổn định. Máy này nghe đơn giản nhưng có hai vai trò:

- Giữ nhịp cho cả line, không để máy in phải chờ bo.
- Hạn chế công nhân cầm bo bằng tay, giảm nguy cơ bám bẩn và phóng tĩnh điện.

Thông số cần quan tâm: kích thước bo tối đa và tối thiểu mà băng tải nhận. Đây cũng là lý do bo nhỏ thường được ghép panel và có rail (dải biên) để băng tải kẹp được.

## 2. Máy in kem hàn (stencil printer)

Máy in căn chỉnh PCB với stencil bằng camera đọc fiducial, rồi dao gạt ép kem hàn qua lỗ stencil xuống pad. Máy in tự động kiểm soát được áp lực dao gạt, tốc độ in, tốc độ tách stencil và chu kỳ lau stencil. Máy in tay hoặc bán tự động không làm được điều này một cách ổn định.

Vì sao máy in quan trọng? Phần lớn lỗi hàn SMT như chạm thiếc, thiếu thiếc hay bi thiếc bắt nguồn từ lượng kem in ra. Chất lượng in phụ thuộc vào ba yếu tố: máy in, stencil và kem hàn.

Thiết bị đi kèm:

- Stencil: inox cắt laser, độ dày phổ biến 0.08–0.15 mm. Kích thước lỗ (aperture) được tối ưu theo IPC-7525, với area ratio ≥ 0.66. Xem: [Làm stencil SMT](/lam-stencil-smt).
- Tủ lạnh bảo quản kem hàn và quy trình rã đông, khuấy kem theo hướng dẫn của nhà sản xuất kem.
- Máy rửa stencil để làm sạch sau mỗi ca hoặc khi đổi sản phẩm.

## 3. SPI: máy kiểm tra kem hàn

SPI (Solder Paste Inspection) đo từng điểm kem in trên pad: thể tích, diện tích, chiều cao và độ lệch so với pad. Nếu điểm kem nào vượt giới hạn, bo bị đánh dấu lỗi ngay trước khi linh kiện được đặt lên.

Lợi ích lớn nhất của SPI là sửa lỗi rẻ. Bo in lỗi chỉ cần lau sạch kem và in lại. Nếu lỗi đi tiếp qua reflow, kỹ thuật viên phải tháo linh kiện, hàn lại, có khi phải bỏ cả bo, nhất là với BGA và QFN.

Dữ liệu SPI còn giúp kỹ sư điều chỉnh máy in: khi thể tích kem giảm dần theo thời gian, đó là dấu hiệu stencil cần lau hoặc kem đã đặc lại.

## 4. Máy gắp đặt linh kiện (pick and place / mounter)

Đây là trái tim của dây chuyền SMT và thường là phần đắt nhất. Đầu gắp dùng vòi hút chân không lấy linh kiện từ feeder (linh kiện dạng cuộn), tray (khay) hoặc ống. Camera nhận diện vị trí và góc của linh kiện, rồi máy đặt chính xác lên pad theo tọa độ trong chương trình, được lập từ file CPL của khách hàng.

![Bên trong máy gắp đặt: cụm đầu gắp và dãy feeder](/blog/day-chuyen-smt/dau-gap.jpg)
^ Bên trong máy gắp đặt: cụm đầu gắp và dãy feeder: [Peripitus](https://commons.wikimedia.org/wiki/File:Pick_and_place_internals_of_surface_mount_machine.JPG), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0), Wikimedia Commons.

Các thông số quan trọng khi đánh giá máy gắp đặt:

- Dải linh kiện: linh kiện nhỏ nhất (ví dụ 0201) và lớn nhất (IC lớn, connector, shield).
- Số lượng feeder và tray: quyết định một lần setup lắp được bao nhiêu mã linh kiện khác nhau. BOM có nhiều mã cần nhiều feeder. Nếu không đủ, phải đổi feeder giữa chừng hoặc chạy nhiều lượt.
- Độ chính xác đặt: quan trọng với linh kiện pitch nhỏ, BGA, QFN.
- Tốc độ (CPH, components per hour): xem lưu ý bên dưới.

![Feeder của máy SMT đang lắp một cuộn linh kiện](/blog/day-chuyen-smt/feeder.jpg)
^ Feeder của máy SMT đang lắp một cuộn linh kiện: [Peripitus](https://commons.wikimedia.org/wiki/File:Surface_mount_component_feeder.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0), Wikimedia Commons.

Lưu ý về tốc độ CPH: con số trên catalogue là tốc độ lý thuyết, đo trong điều kiện tối ưu (tiêu chuẩn đo tốc độ máy đặt là IPC-9850). Tốc độ thực tế trên bo của bạn thấp hơn nhiều, tùy số loại linh kiện, kích thước linh kiện, số lần đổi đầu hút và cách tối ưu chương trình. Vì vậy, khi đánh giá năng lực, nên hỏi sản lượng thực tế cho một bo tương tự thay vì chỉ so CPH.

Ở line nêu trên, hai máy Panasonic NPM-W2 có tổng cộng 206 feeder và 20 tray, lắp linh kiện từ 0201 đến 120 × 90 mm.

Vì sao line thường có hai máy gắp đặt trở lên? Để chia tải: một máy chuyên linh kiện nhỏ tốc độ cao, máy còn lại xử lý IC và linh kiện lớn. Như vậy line không bị nghẽn ở một máy, đồng thời có nhiều vị trí feeder hơn cho BOM nhiều mã.

## 5. Lò reflow

Lò reflow có nhiều vùng nhiệt nối tiếp, bo chạy qua trên băng tải xích hoặc lưới. Mỗi vùng được đặt một nhiệt độ riêng để tạo ra biên dạng nhiệt (profile) gồm gia nhiệt, ngâm nhiệt, reflow (vượt điểm nóng chảy của thiếc) và làm nguội.

Số vùng nhiệt có ý nghĩa gì? Nhiều vùng hơn cho phép:

- Tăng nhiệt từ từ hơn, đặc biệt với bo dày hoặc bo nhiều lớp đồng hút nhiệt.
- Tinh chỉnh profile chính xác hơn cho từng sản phẩm.
- Chạy băng tải nhanh hơn mà vẫn giữ được profile đúng.

Line nêu trên dùng lò JT TEA-1000 với 10 vùng nhiệt.

Với kem hàn không chì SAC305, nhiệt độ nóng chảy khoảng 217–220 °C. Nhiệt độ đỉnh thường nằm trong khoảng 235–250 °C. Giá trị cụ thể luôn lấy theo datasheet của kem hàn và giới hạn nhiệt của linh kiện. Mỗi sản phẩm mới nên được đo profile thật bằng cặp nhiệt gắn trên bo mẫu, không chỉ dựa vào nhiệt độ cài đặt của lò.

Một số lò có buồng khí nitơ để giảm oxy hóa. Đây là tùy chọn, dùng cho các ứng dụng cụ thể.

## 6. AOI: máy kiểm tra quang học tự động

AOI (Automated Optical Inspection) đặt sau lò reflow. Máy chụp ảnh bo từ nhiều góc và so sánh với chương trình chuẩn để phát hiện:

- Thiếu linh kiện, sai linh kiện, sai cực tính.
- Linh kiện lệch, xoay, dựng đứng (tombstone).
- Chạm thiếc, thiếu thiếc, mối hàn không ướt.

Giới hạn của AOI: camera chỉ nhìn thấy những gì lộ ra bên ngoài. Mối hàn nằm dưới thân linh kiện, như bi của BGA hay pad nhiệt của QFN, cần X-ray để kiểm tra. Khi bo của bạn có BGA, hãy hỏi đơn vị gia công phương án kiểm tra các mối hàn này.

Line nêu trên dùng AOI Magic Ray V5000H sau reflow.

## 7. Unloader: máy nhận bo

Unloader nhận bo cuối line vào magazine, chuyển sang công đoạn tiếp theo: sửa lỗi, lắp mặt thứ hai, cắm linh kiện DIP, test hoặc tách panel.

## Thiết bị phụ trợ ngoài line

Một line SMT hoạt động ổn định cần thêm:

- Tủ chống ẩm, lò sấy cho linh kiện nhạy ẩm (MSD), theo IPC/JEDEC J-STD-033.
- Tủ lạnh kem hàn và đồng hồ theo dõi thời gian kem để ngoài.
- Máy rửa stencil.
- Xe feeder, giá đỡ reel để chuẩn bị linh kiện offline, giảm thời gian dừng line khi đổi sản phẩm.
- Máy đo profile nhiệt cho lò reflow.
- Trạm sửa (rework), máy X-ray nếu có BGA.
- Kiểm soát tĩnh điện (ESD): sàn, bàn, vòng đeo tay, bao bì chống tĩnh điện. Xem bài [ESD là gì](/blog/esd-la-gi).

## Sau line SMT là gì?

Không phải mọi bo đều xong sau line SMT. Tùy sản phẩm, bo còn đi qua:

- Lắp mặt thứ hai: lật bo và chạy lại line SMT.
- DIP: cắm linh kiện xuyên lỗ, hàn sóng hoặc hàn tay. MACV có 2 line hàn sóng (bo rộng 50–350 mm), hàn tay và AOI sau hàn sóng.
- Test chức năng, nạp firmware.
- Box build: lắp PCBA vào vỏ, test thành phẩm, đóng gói.

## Checklist đánh giá năng lực SMT của đơn vị gia công

Khi chọn nhà cung cấp gia công SMT, hãy hỏi những câu sau:

1. Line có máy in tự động, SPI và AOI không? Line thiếu SPI hoặc AOI sẽ phụ thuộc nhiều vào kiểm tra bằng mắt.
2. Kích thước bo, độ dày bo và dải linh kiện máy nhận được là bao nhiêu? So với thiết kế của bạn.
3. Có bao nhiêu feeder? BOM của bạn có bao nhiêu mã SMD?
4. Lắp được hai mặt không? Kiểm tra BGA, QFN bằng cách nào?
5. Lò reflow có bao nhiêu vùng nhiệt? Có đo profile cho sản phẩm mới không?
6. Quy trình quản lý linh kiện nhạy ẩm và kem hàn thế nào?
7. Có duyệt mẫu đầu (first article) trước khi chạy hàng loạt không?
8. Báo cáo kiểm tra gửi kèm lô hàng gồm những gì?

## Câu hỏi thường gặp về dây chuyền SMT

### Một dây chuyền SMT gồm bao nhiêu máy?

Line cơ bản gồm máy in kem hàn, máy gắp đặt và lò reflow. Một line đầy đủ thường có thêm loader, SPI, một hoặc nhiều máy gắp đặt, AOI và unloader, tổng cộng khoảng 7–8 vị trí máy.

### Máy SMT là máy gì?

Trong cách nói thông thường, "máy SMT" thường là máy gắp đặt linh kiện (pick and place). Đúng ra, "máy SMT" bao gồm tất cả các máy trong dây chuyền SMT.

### Dây chuyền SMT có làm được linh kiện DIP không?

Không. Linh kiện DIP (chân cắm) được lắp ở công đoạn riêng, bằng hàn sóng, hàn chọn lọc hoặc hàn tay, sau khi bo đã qua line SMT.

### Tốc độ CPH có phải là sản lượng thực tế không?

Không. CPH trên catalogue là tốc độ lý thuyết. Sản lượng thực tế phụ thuộc vào bo, BOM và cách tối ưu chương trình.

## Gửi thiết kế để kiểm tra khả năng sản xuất

Xem đầy đủ thiết bị và giới hạn kỹ thuật tại [Năng lực sản xuất](/nang-luc-san-xuat). Nếu thiết kế của bạn vượt các giới hạn đó, cứ gửi qua [Yêu cầu báo giá](/bao-gia). Kỹ sư MACV sẽ review DFM và nói rõ làm được hay không, kèm báo giá [gia công SMT – PCBA](/gia-cong-smt-pcba).
