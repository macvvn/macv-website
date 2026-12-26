---
title: "PCB là gì? Cấu tạo, phân loại và quy trình sản xuất"
description: "PCB là gì? Giải thích cấu tạo bảng mạch in, các loại PCB phổ biến, lớp phủ bề mặt, quy trình sản xuất và cách gửi file chuẩn để đặt PCB kèm lắp ráp PCBA."
slug: pcb-la-gi
date: 2026-12-26
image: /blog/pcb-la-gi/hero.jpg
image_alt: "Mặt dưới một bo mạch in đã lắp linh kiện SMD, có solder mask xanh và chữ in ký hiệu linh kiện"
image_credit: "Mặt dưới một bo mạch in đã lắp linh kiện SMD, có solder mask xanh và chữ in ký hiệu linh kiện: [ComputerUserUser](https://commons.wikimedia.org/wiki/File:Caviar_2340_Hard_Drive_Circuit_Board_Side_1.jpg), [CC0](http://creativecommons.org/publicdomain/zero/1.0/deed.en), Wikimedia Commons (đã cắt)."
url: /blog/pcb-la-gi
primary_keyword: pcb là gì
secondary_keywords: [pcb, mạch in pcb, mạch pcb, bảng mạch in, board pcb, mạch in pcb là gì]
internal_links: [/gia-cong-smt-pcba/pcba-tron-goi, /gia-cong-smt-pcba, /thiet-ke-mach-dien-tu, /lam-stencil-smt, /bao-gia]
---

# PCB là gì? Cấu tạo, phân loại và quy trình sản xuất bảng mạch in

PCB (Printed Circuit Board) là bảng mạch in: một tấm nền cách điện có các đường dẫn bằng đồng, dùng để đỡ và nối điện các linh kiện điện tử. Gần như mọi thiết bị điện tử, từ bộ sạc điện thoại đến công tơ điện tử, đều có ít nhất một tấm PCB bên trong.

Bài viết này dành cho kỹ sư và người mua hàng đang chuẩn bị làm mạch. Bài giải thích PCB được cấu tạo thế nào, có những loại nào, được sản xuất qua các bước nào, và cần gửi gì để nhận báo giá chính xác.

## PCB và PCBA khác nhau thế nào?

Hai thuật ngữ này hay bị dùng lẫn, nhưng là hai giai đoạn khác nhau:

- PCB là tấm mạch trần: có đường đồng, lỗ khoan, lớp phủ và chữ in, nhưng chưa có linh kiện.
- PCBA (Printed Circuit Board Assembly) là PCB đã được lắp linh kiện và hàn xong, sẵn sàng để test và lắp vào sản phẩm.

Quy trình thông thường: thiết kế → sản xuất PCB → lắp ráp linh kiện (SMT, DIP) → kiểm tra → PCBA. Khi bạn đặt "gia công PCBA trọn gói", đơn vị gia công sẽ lo cả PCB, linh kiện và lắp ráp. Xem thêm: [PCBA trọn gói](/gia-cong-smt-pcba/pcba-tron-goi).

## Cấu tạo của một tấm PCB

Một tấm PCB cứng thông dụng gồm các lớp sau, tính từ trong ra ngoài:

### 1. Vật liệu nền (substrate)

Vật liệu phổ biến nhất là FR-4: sợi thủy tinh dệt tẩm nhựa epoxy, có khả năng chống cháy. FR-4 được phân theo nhiệt độ chuyển thủy tinh (Tg):

- Tg tiêu chuẩn, khoảng 130–140 °C: đủ cho phần lớn sản phẩm dân dụng.
- Tg cao, từ khoảng 170 °C trở lên: dùng khi bo nhiều lớp, phải qua nhiều lần reflow không chì, hoặc làm việc ở nhiệt độ cao.

Ngoài FR-4 còn có nền nhôm (MCPCB) cho đèn LED và mạch công suất cần tản nhiệt, nền polyimide cho mạch dẻo, và vật liệu cao tần (như PTFE hoặc ceramic-filled) cho mạch RF.

Độ dày bo phổ biến nhất là 1.6 mm. Các độ dày khác như 0.8 mm, 1.0 mm, 1.2 mm hay 2.0 mm cũng thường gặp.

### 2. Lớp đồng

Đồng được ép lên một hoặc hai mặt của nền, sau đó được ăn mòn để tạo đường mạch. Độ dày đồng thường tính bằng ounce (oz): 1 oz/ft² tương đương khoảng 35 µm. Bo tín hiệu thường dùng 1 oz; bo nguồn dòng lớn có thể dùng 2 oz hoặc hơn.

### 3. Lớp phủ hàn (solder mask)

Đây là lớp sơn mỏng phủ lên đường đồng, thường có màu xanh lá. Lớp này chống oxy hóa, cách điện giữa các đường mạch và ngăn thiếc hàn chảy lan khi hàn. Chỉ có pad (vị trí hàn linh kiện) là được để hở.

### 4. Lớp chữ in (silkscreen)

Đây là lớp mực in ký hiệu linh kiện (R1, C5, U3…), dấu cực tính, logo và mã phiên bản. Lớp này giúp việc lắp ráp, kiểm tra và sửa chữa nhanh hơn.

### 5. Lớp phủ bề mặt pad (surface finish)

Đồng trần bị oxy hóa rất nhanh, nên pad phải được phủ một lớp bảo vệ để giữ khả năng hàn:

| Lớp phủ | Đặc điểm | Thường dùng cho |
|---|---|---|
| HASL / HASL không chì | Rẻ, dễ hàn, bề mặt không thật phẳng | Bo dân dụng, linh kiện không quá nhỏ |
| ENIG (Niken – Vàng hóa học) | Bề mặt phẳng, bảo quản lâu | BGA, QFN, linh kiện chân nhỏ |
| OSP | Rẻ, phẳng, thời gian bảo quản ngắn hơn | Sản xuất hàng loạt, lắp ráp nhanh sau khi nhận bo |
| Bạc hóa học / Thiếc hóa học | Phẳng, giá trung bình | Một số ứng dụng đặc thù |
| ENEPIG | Phẳng, hỗ trợ cả hàn và bonding dây | Ứng dụng cao cấp |

Nếu bo có BGA hoặc linh kiện pitch nhỏ, nên chọn lớp phủ phẳng như ENIG hoặc OSP thay vì HASL.

### 6. Lỗ khoan và via

- Lỗ xuyên mạ (PTH) dùng cho linh kiện cắm (DIP) và để nối các lớp.
- Via là lỗ nhỏ nối điện giữa các lớp đồng. Có via xuyên (through via), via mù (blind via: nối từ lớp ngoài vào lớp trong) và via chôn (buried via: chỉ nằm giữa các lớp trong).
- Bo có microvia và mật độ đường mạch cao được gọi là HDI.

![Via được lấp kín trên bo mạch, cạnh linh kiện SMD](/blog/pcb-la-gi/via.jpg)
^ Via được lấp kín trên bo mạch, cạnh linh kiện SMD: [Phiarc](https://commons.wikimedia.org/wiki/File:Filled_vias.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), Wikimedia Commons.

## Các loại PCB phổ biến

### Theo số lớp

- PCB 1 lớp: chỉ có đồng ở một mặt. Rẻ nhất, dùng cho mạch đơn giản như nguồn nhỏ hay bo đèn.
- PCB 2 lớp: đồng hai mặt, nối nhau bằng lỗ mạ. Đây là loại phổ biến nhất cho bo điều khiển và IoT.
- PCB nhiều lớp (4, 6, 8 lớp…): có thêm các lớp đồng bên trong, thường dành riêng cho mặt đất (GND) và nguồn. Loại này giúp chống nhiễu, điều khiển trở kháng, và cần thiết cho vi xử lý tốc độ cao, DDR, RF.

### Theo độ cứng

- PCB cứng (rigid): FR-4, nền nhôm… Chiếm phần lớn sản lượng.
- PCB dẻo (flex): nền polyimide, uốn được. Dùng trong camera, thiết bị đeo, cáp nối bên trong sản phẩm.
- PCB cứng–dẻo (rigid-flex): kết hợp cả hai, giảm số đầu nối nhưng chi phí cao.

### Theo vật liệu

- FR-4: thông dụng.
- Nền nhôm (MCPCB): tản nhiệt tốt cho LED công suất.
- Vật liệu cao tần: cho anten, radar, RF.

## Quy trình sản xuất PCB

Dưới đây là quy trình tiêu biểu cho một bo nhiều lớp. Bo 1–2 lớp sẽ bỏ qua các bước làm lớp trong.

1. Kiểm tra file và CAM: nhà sản xuất kiểm tra file Gerber, khoan và kích thước; ghép bo thành panel; báo lại nếu có vi phạm giới hạn công nghệ.
2. Làm lớp trong: phủ phim cảm quang, chiếu sáng theo hình mạch, rồi ăn mòn đồng để tạo đường mạch.
3. AOI lớp trong: kiểm tra quang học để phát hiện đứt mạch hoặc chạm mạch trước khi ép.
4. Ép lớp (lamination): xếp các lớp đồng và prepreg, ép nóng thành một khối.
5. Khoan: khoan CNC các lỗ linh kiện và via. Lỗ rất nhỏ có thể khoan bằng laser.
6. Mạ đồng lỗ: phủ đồng lên thành lỗ để nối điện giữa các lớp.
7. Làm lớp ngoài: tạo hình mạch cho hai mặt ngoài bằng chiếu sáng, mạ và ăn mòn.
8. Phủ solder mask: phủ lớp mask, chiếu sáng và tráng để mở pad.
9. In silkscreen: in ký hiệu linh kiện và logo.
10. Phủ bề mặt: HASL, ENIG, OSP… theo yêu cầu.
11. Test điện: dùng flying probe (cho số lượng ít) hoặc jig kim (cho số lượng lớn) để kiểm tra hở mạch và ngắn mạch.
12. Gia công định hình: phay (routing) hoặc cắt V-cut để tách bo, rồi kiểm tra ngoại quan và đóng gói.

Về tiêu chuẩn chất lượng, IPC-6012 quy định yêu cầu hiệu năng cho PCB cứng, còn IPC-A-600 mô tả tiêu chí chấp nhận ngoại quan của PCB. Cả hai chia sản phẩm thành 3 cấp (Class 1, 2, 3). Class 3 là cấp khắt khe nhất, dành cho thiết bị yêu cầu độ tin cậy cao. Sau khi lắp ráp, PCBA được đánh giá theo IPC-A-610.

## Những thông số cần chốt khi đặt PCB

Một yêu cầu đặt PCB đầy đủ nên ghi rõ:

- Số lớp và cấu trúc lớp (stack-up) nếu có yêu cầu trở kháng.
- Vật liệu và Tg: FR-4 Tg tiêu chuẩn hay Tg cao, hoặc nền nhôm.
- Độ dày bo và độ dày đồng của lớp ngoài và lớp trong.
- Kích thước đường mạch và khoảng cách nhỏ nhất, đường kính lỗ khoan nhỏ nhất.
- Lớp phủ bề mặt: HASL, ENIG, OSP…
- Màu solder mask và màu chữ.
- Cách ghép panel: bo rời, V-cut hay tab, có rail và fiducial cho máy SMT hay không.
- Số lượng: mẫu, mỗi đơn và dự kiến mỗi năm.
- Yêu cầu test và IPC class (nếu có).

Nếu bo sẽ được lắp ráp SMT ngay sau đó, nên thống nhất cách ghép panel với bên lắp ráp trước khi đặt PCB. Panel sai kích thước so với băng tải máy hoặc thiếu fiducial sẽ làm chậm và đội chi phí lắp ráp.

## File cần gửi để đặt PCB

- Gerber (RS-274X), hoặc ODB++ / IPC-2581: hình ảnh từng lớp đồng, mask, chữ, paste và đường viền bo.
- File khoan (NC Drill / Excellon): vị trí và đường kính lỗ.
- Bản vẽ chế tạo (fabrication drawing): stack-up, vật liệu, dung sai, yêu cầu đặc biệt.

Nếu cần cả lắp ráp, gửi thêm:

- BOM có mã linh kiện của nhà sản xuất (MPN).
- File CPL / pick-and-place: tọa độ và góc xoay từng linh kiện.
- Assembly drawing: cực tính, linh kiện không lắp (DNP).

Lớp paste trong Gerber cũng là dữ liệu để làm stencil in kem hàn. Xem thêm: [Làm stencil SMT](/lam-stencil-smt).

## Sai sót thường gặp khi thiết kế và đặt PCB

Đây là những lỗi kỹ sư mua hàng và R&D hay gặp khi gửi file:

1. Footprint không khớp linh kiện thật: pad quá nhỏ hoặc sai khoảng cách chân, dẫn đến hàn kém hoặc không lắp được.
2. Thiếu lớp paste hoặc lớp paste không đúng: stencil sai, kem hàn bị thừa hoặc thiếu.
3. Đường mạch hoặc lỗ khoan vượt giới hạn công nghệ: bo vẫn làm được nhưng phải chuyển sang quy trình đắt hơn.
4. Không có fiducial: máy gắp đặt khó căn chỉnh chính xác, nhất là với linh kiện nhỏ.
5. Linh kiện quá sát mép bo: không còn chỗ cho băng tải hoặc cho đường V-cut.
6. Chọn HASL cho bo có BGA hoặc QFN pitch nhỏ: bề mặt không phẳng làm tăng lỗi hàn.
7. Gửi nhầm phiên bản file: Gerber và BOM không cùng một revision.

Những lỗi này thường được phát hiện ở bước review DFM (Design for Manufacturing) trước khi sản xuất. Review sớm rẻ hơn rất nhiều so với sửa sau khi đã có bo.

## Nên đặt PCB riêng hay đặt PCBA trọn gói?

Đặt PCB riêng phù hợp khi bạn tự lắp ráp, đã có xưởng SMT, hoặc chỉ cần vài tấm để thử nghiệm.

Đặt PCBA trọn gói phù hợp khi bạn muốn một đầu mối chịu trách nhiệm cả PCB, linh kiện, lắp ráp và test. Lợi ích chính:

- PCB được ghép panel đúng theo máy SMT sẽ dùng.
- Bên lắp ráp chịu trách nhiệm đối chiếu Gerber, BOM và CPL trước khi sản xuất.
- Một báo giá và một lịch giao hàng, thay vì phải điều phối nhiều nhà cung cấp.

Tại MACV, dịch vụ [PCBA trọn gói](/gia-cong-smt-pcba/pcba-tron-goi) gồm PCB làm qua nhà máy đối tác đã được đánh giá, linh kiện mua từ nhà phân phối chính hãng, và lắp ráp trên line SMT có SPI, AOI. Báo giá được tách theo từng hạng mục để bạn đối chiếu. Line SMT nhận bo từ 50 × 50 đến 400 × 340 mm, dày 0.6–6 mm, linh kiện nhỏ nhất 0201. Xem đầy đủ tại [Gia công SMT – PCBA](/gia-cong-smt-pcba).

Nếu chưa có thiết kế, hoặc cần thu nhỏ bo, giảm chi phí BOM hay thay linh kiện ngừng sản xuất, xem dịch vụ [Thiết kế mạch điện tử](/thiet-ke-mach-dien-tu).

## Câu hỏi thường gặp về PCB

### PCB viết tắt của từ gì?

PCB là viết tắt của Printed Circuit Board, tiếng Việt là bảng mạch in hoặc mạch in.

### Mạch in PCB có mấy lớp?

PCB có thể có 1 lớp, 2 lớp hoặc nhiều lớp (4, 6, 8 lớp trở lên). Bo 2 lớp phổ biến nhất cho sản phẩm dân dụng. Bo nhiều lớp dùng cho mạch tốc độ cao hoặc cần chống nhiễu tốt.

### Vì sao PCB thường có màu xanh lá?

Màu xanh là màu của lớp solder mask. Màu này phổ biến vì dễ nhìn khi kiểm tra bằng mắt và là lựa chọn tiêu chuẩn ở hầu hết nhà sản xuất. Các màu khác như đen, trắng, đỏ, xanh dương vẫn làm được, nhưng có thể làm thời gian hoặc chi phí thay đổi.

### File Gerber là gì?

Gerber là định dạng file mô tả hình ảnh từng lớp của PCB: đồng, solder mask, chữ in, paste, đường viền. Đây là file tiêu chuẩn để nhà sản xuất làm PCB và stencil.

### PCB khác PCBA ở điểm nào?

PCB là bảng mạch trần, chưa có linh kiện. PCBA là PCB đã được lắp và hàn linh kiện.

## Cần báo giá PCB kèm lắp ráp?

Gửi Gerber, BOM và CPL cùng số lượng dự kiến qua form [Yêu cầu báo giá](/bao-gia). Kỹ sư MACV sẽ review DFM và phản hồi các điểm cần lưu ý trước khi báo giá. Nếu file còn thiếu, cứ gửi những gì bạn đang có, chúng tôi sẽ báo phần cần bổ sung.
