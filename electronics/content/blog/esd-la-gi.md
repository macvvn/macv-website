---
title: "ESD là gì? Phóng tĩnh điện và cách chống trong xưởng"
description: "ESD là gì? Vì sao phóng tĩnh điện làm hỏng linh kiện điện tử, các tiêu chuẩn ANSI/ESD S20.20, IEC 61340-5-1 và cách thiết lập khu vực chống tĩnh điện EPA."
slug: esd-la-gi
date: 2026-12-26
image: /blog/esd-la-gi/hero.jpg
image_alt: "Vòng đeo tay chống tĩnh điện có dây xoắn và kẹp nối đất"
image_credit: "Vòng đeo tay chống tĩnh điện có dây xoắn và kẹp nối đất: [MKFI](https://commons.wikimedia.org/wiki/File:Antistatic_wrist_strap_2.JPG), Public domain, Wikimedia Commons (đã cắt)."
url: /blog/esd-la-gi
primary_keyword: esd là gì
secondary_keywords: [chống tĩnh điện, phóng tĩnh điện, khu vực EPA, vòng đeo tay chống tĩnh điện, túi chống tĩnh điện, sàn chống tĩnh điện]
internal_links: [/gia-cong-smt-pcba, /gia-cong-smt-pcba/pcba-khach-cap-linh-kien, /nang-luc-san-xuat, /bao-gia]
---

# ESD là gì? Phóng tĩnh điện và cách chống tĩnh điện trong xưởng điện tử

ESD (Electrostatic Discharge) là hiện tượng phóng tĩnh điện: điện tích tích tụ trên một vật phóng đột ngột sang vật khác khi hai vật chạm nhau hoặc ở rất gần nhau. Cú giật nhẹ khi chạm tay nắm cửa vào ngày hanh khô chính là ESD. Với con người, nó chỉ gây khó chịu. Với linh kiện bán dẫn, nó có thể phá hỏng linh kiện ngay lập tức, hoặc âm thầm làm giảm tuổi thọ.

Bài viết giải thích vì sao ESD là rủi ro lớn trong sản xuất điện tử, các tiêu chuẩn kiểm soát ESD được dùng phổ biến, và các biện pháp cụ thể cho xưởng, kho và quá trình vận chuyển linh kiện, PCBA.

> Lưu ý: "ESD" còn được dùng trong y khoa (ví dụ nội soi ESD) và một số lĩnh vực khác. Bài này chỉ nói về ESD trong điện tử.

## Tĩnh điện sinh ra như thế nào?

Tĩnh điện chủ yếu sinh ra do tiếp xúc rồi tách rời giữa hai vật liệu (hiệu ứng ma sát điện, triboelectric). Ví dụ:

- Đi lại trên sàn, nhất là thảm hoặc sàn nhựa.
- Bóc băng keo, kéo màng nilon, mở túi nhựa thường.
- Tháo linh kiện ra khỏi khay nhựa không chống tĩnh điện.
- Bo mạch trượt trên băng tải hoặc mặt bàn.

Độ ẩm càng thấp thì điện tích càng dễ tích tụ, nên mùa khô và phòng máy lạnh là lúc rủi ro ESD cao nhất.

Quan trọng hơn: con người thường chỉ cảm nhận được cú phóng điện từ khoảng vài nghìn volt trở lên. Nhiều linh kiện nhạy cảm hỏng ở mức thấp hơn nhiều. Nói cách khác, phần lớn các cú phóng tĩnh điện gây hỏng linh kiện xảy ra mà không ai cảm thấy gì.

## ESD làm hỏng linh kiện như thế nào?

Một cú phóng tĩnh điện tạo ra dòng điện rất lớn trong thời gian rất ngắn. Dòng này có thể làm thủng lớp oxide mỏng trong transistor MOS, làm nóng chảy đường kim loại hoặc mối nối bên trong chip.

Hư hỏng do ESD chia thành hai loại:

### Hỏng hoàn toàn (catastrophic failure)

Linh kiện chết hẳn hoặc sai chức năng rõ ràng. Loại này dễ phát hiện ở bước test chức năng.

### Hỏng tiềm ẩn (latent defect)

Linh kiện bị tổn thương một phần nhưng vẫn qua được test. Sau đó nó có thể hỏng khi đã nằm trong sản phẩm của khách hàng: sau vài tuần, vài tháng, hoặc khi gặp nhiệt độ hay điện áp cao. Đây là loại nguy hiểm nhất, vì gây ra lỗi ngoài hiện trường, hàng bảo hành và tổn hại uy tín thương hiệu, trong khi không thể truy ngược nguyên nhân.

## Mức độ nhạy ESD của linh kiện

Độ nhạy ESD của linh kiện được đo theo các mô hình thử nghiệm tiêu chuẩn:

- HBM (Human Body Model): mô phỏng phóng điện từ cơ thể người sang linh kiện. Tiêu chuẩn thử là ANSI/ESDA/JEDEC JS-001.
- CDM (Charged Device Model): mô phỏng việc chính linh kiện bị tích điện rồi phóng ra khi chạm vật dẫn, rất hay gặp trong lắp ráp tự động. Tiêu chuẩn thử là ANSI/ESDA/JEDEC JS-002.

Datasheet của nhiều IC ghi mức chịu ESD theo HBM và CDM. Linh kiện có mức chịu thấp, như một số IC RF, MOSFET nhỏ, cảm biến hay LED, cần được bảo vệ chặt chẽ hơn.

## Các tiêu chuẩn kiểm soát ESD

Hai tiêu chuẩn được dùng phổ biến nhất để xây dựng chương trình kiểm soát ESD trong nhà máy:

- ANSI/ESD S20.20, của ESD Association (Mỹ).
- IEC 61340-5-1, của Ủy ban Kỹ thuật Điện Quốc tế.

Hai tiêu chuẩn có cấu trúc tương tự, và đều yêu cầu doanh nghiệp có một chương trình kiểm soát ESD bằng văn bản, gồm:

1. Người phụ trách chương trình và kế hoạch đào tạo.
2. Quy định khu vực bảo vệ tĩnh điện (EPA).
3. Hệ thống nối đất cho người, bàn làm việc, thiết bị.
4. Yêu cầu bao bì và cách vận chuyển linh kiện nhạy ESD.
5. Kế hoạch kiểm tra định kỳ (compliance verification): đo điện trở, kiểm tra vòng đeo tay, giày, sàn.
6. Ghi nhãn, nhận diện vật phẩm nhạy ESD.

![Nhãn cảnh báo linh kiện nhạy tĩnh điện trên túi chống tĩnh điện](/blog/esd-la-gi/nhan-esd.jpg)
^ Nhãn cảnh báo linh kiện nhạy tĩnh điện trên túi chống tĩnh điện: [Tpdwkouaa](https://commons.wikimedia.org/wiki/File:ESD_label.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), Wikimedia Commons.

Theo ANSI/ESD S20.20, phiên bản hiện hành được thiết kế để bảo vệ các linh kiện có ngưỡng chịu từ 100 V HBM và 200 V CDM trở lên. Linh kiện nhạy hơn cần biện pháp bổ sung.

## Khu vực EPA: những gì cần có

EPA (ESD Protected Area) là khu vực được kiểm soát để linh kiện và bo mạch có thể được cầm nắm mà không bị hỏng do tĩnh điện. EPA phải được đánh dấu rõ, và mọi người vào khu vực đều phải tuân thủ quy định.

### 1. Nối đất cho người

- Vòng đeo tay chống tĩnh điện (wrist strap): dây nối với điểm nối đất, bên trong có điện trở khoảng 1 MΩ để an toàn cho người dùng. Đây là biện pháp chính cho người làm việc ngồi tại bàn. Vòng phải được kiểm tra hằng ngày, hoặc dùng thiết bị giám sát liên tục.
- Giày hoặc dây gót chống tĩnh điện, kết hợp sàn tản điện: dùng cho người phải di chuyển. Hệ thống giày và sàn phải được đo kiểm định kỳ.

### 2. Bề mặt làm việc

- Thảm bàn tản điện, nối đất qua dây riêng.
- Ghế, xe đẩy, kệ trong EPA cũng phải là loại tản điện và được nối đất (qua sàn hoặc dây).

### 3. Sàn chống tĩnh điện

Sàn epoxy tản điện, sàn vinyl chống tĩnh điện, hoặc thảm sàn chống tĩnh điện. Sàn chỉ có tác dụng khi kết hợp với giày phù hợp và được đo kiểm định kỳ. Một sàn chống tĩnh điện đi với giày thường thì gần như vô dụng.

### 4. Xử lý vật cách điện

Vật cách điện như nhựa thường, giấy, nilon, cốc nhựa không thể nối đất: điện tích trên chúng không thoát được qua dây đất. Có hai cách xử lý:

- Loại bỏ vật cách điện không cần thiết ra khỏi bàn làm việc.
- Dùng máy ion hóa (ionizer) để trung hòa điện tích, khi vật cách điện là bắt buộc trong quy trình.

### 5. Thiết bị và dụng cụ

Mỏ hàn phải nối đất. Máy móc trên line SMT phải được nối đất đúng cách. Dụng cụ như nhíp, khay, hộp đựng phải là loại chống tĩnh điện.

### 6. Kiểm soát môi trường

Độ ẩm ổn định giúp giảm sinh tĩnh điện. Tuy vậy, các tiêu chuẩn không xem độ ẩm là biện pháp bảo vệ chính, vì không thể dựa vào nó.

## Bao bì chống tĩnh điện: chọn loại nào?

Đây là phần hay bị hiểu nhầm nhất. Không phải túi nào "màu hồng" hay "chống tĩnh điện" cũng có tác dụng như nhau:

| Loại | Đặc điểm | Dùng khi |
|---|---|---|
| Túi che chắn (shielding bag) | Có lớp kim loại hóa, màu bạc xám trong mờ; chặn được trường điện và phóng điện từ bên ngoài | Vận chuyển linh kiện nhạy ESD, PCBA ra ngoài EPA |
| Túi tản điện / antistatic (thường màu hồng) | Hạn chế tự sinh tĩnh điện, không che chắn khỏi phóng điện bên ngoài | Đóng gói vật không nhạy ESD bên trong EPA, lớp đệm |
| Khay, hộp dẫn điện hoặc tản điện | Thường màu đen | Chứa, vận chuyển linh kiện và bo trong xưởng |
| Túi chống ẩm (MBB) | Dùng cho linh kiện nhạy ẩm, kèm gói hút ẩm và thẻ chỉ thị độ ẩm (HIC) | Linh kiện MSD theo J-STD-033 |

![Card mạng đóng trong túi chống tĩnh điện](/blog/esd-la-gi/tui-chong-tinh-dien.jpg)
^ Card mạng đóng trong túi chống tĩnh điện: [Harke](https://commons.wikimedia.org/wiki/File:ESD_Verpackung.jpg), Public domain, Wikimedia Commons.

Nguyên tắc: linh kiện và PCBA nhạy ESD khi ra khỏi EPA phải nằm trong bao bì che chắn, đóng kín.

## Những lỗi ESD thường gặp trong thực tế

1. Đeo vòng tay nhưng không cắm dây vào điểm nối đất, hoặc dây đã đứt mà không kiểm tra.
2. Mở túi linh kiện ngoài EPA, ví dụ ở khu văn phòng hoặc khu nhận hàng.
3. Để túi nilon, hộp xốp, băng keo thường trên bàn lắp ráp.
4. Dùng túi hồng để vận chuyển PCBA đi xa, trong khi loại túi này không che chắn.
5. Cầm bo bằng ngón tay chạm vào chân linh kiện, connector thay vì cầm ở mép bo.
6. Lắp sàn chống tĩnh điện nhưng người làm việc mang giày thường.
7. Không đo kiểm định kỳ: vòng tay, thảm bàn, sàn xuống cấp mà không ai biết.

## Nếu bạn cấp linh kiện cho đơn vị gia công

Rủi ro ESD không chỉ nằm trong xưởng gia công, mà còn ở cách linh kiện được đóng gói và gửi đi. Khi bạn dùng dịch vụ [PCBA khách cấp linh kiện](/gia-cong-smt-pcba/pcba-khach-cap-linh-kien), nên:

- Giữ nguyên bao bì gốc của nhà sản xuất: reel, tray, túi che chắn.
- Linh kiện nhạy ẩm còn nguyên túi MBB, gói hút ẩm và thẻ HIC.
- Không chia nhỏ linh kiện vào túi nilon thường.
- Ghi rõ mã và số lượng từng gói trên phiếu giao hàng.

## Kiểm soát ESD tại MACV

Trong quá trình gia công [SMT – PCBA](/gia-cong-smt-pcba), linh kiện và PCB được kiểm tra đầu vào (IQC) trước khi nhập kho. Khu thành phẩm và kho dùng sàn epoxy chống tĩnh điện. Nếu sản phẩm của bạn có linh kiện đặc biệt nhạy ESD hoặc yêu cầu riêng về bao bì giao hàng, hãy ghi rõ trong yêu cầu báo giá để MACV xác nhận phương án. Thông tin nhà xưởng xem tại [Năng lực sản xuất](/nang-luc-san-xuat).

## Câu hỏi thường gặp về ESD

### ESD là viết tắt của từ gì?

ESD là viết tắt của Electrostatic Discharge, nghĩa là phóng tĩnh điện.

### EPA là gì?

EPA (ESD Protected Area) là khu vực bảo vệ tĩnh điện, nơi người, bề mặt, thiết bị đều được nối đất hoặc kiểm soát để không gây hỏng linh kiện.

### Vòng đeo tay chống tĩnh điện có cần thiết không?

Có, với người làm việc ngồi tại bàn và cầm nắm linh kiện hoặc bo mạch trần. Vòng phải được nối đất và kiểm tra hằng ngày.

### Túi màu hồng có chống tĩnh điện không?

Túi hồng là loại tản điện (antistatic): hạn chế tự sinh tĩnh điện nhưng không che chắn khỏi phóng điện bên ngoài. Để vận chuyển linh kiện nhạy ESD ra ngoài EPA, cần dùng túi che chắn (shielding bag).

### Linh kiện hỏng do ESD có phát hiện được không?

Hỏng hoàn toàn thì phát hiện được qua test. Hỏng tiềm ẩn thường không phát hiện được và chỉ lộ ra khi sản phẩm đã ra thị trường. Đó là lý do phải phòng ngừa thay vì dựa vào kiểm tra.

## Cần gia công PCBA có kiểm soát chất lượng?

Gửi Gerber, BOM, CPL và các yêu cầu đặc biệt về ESD, đóng gói qua form [Yêu cầu báo giá](/bao-gia). Kỹ sư MACV sẽ review và phản hồi phương án trước khi báo giá.
