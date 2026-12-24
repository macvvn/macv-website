import type { StaticImageData } from "next/image"
import lineSmt from "@/public/factory/line-smt.jpg"
import lapRap from "@/public/factory/lap-rap.jpg"
import lineRobot from "@/public/factory/line-robot.jpg"
import kiemCongTo from "@/public/factory/kiem-cong-to.jpg"
import phongKiem from "@/public/factory/phong-kiem.jpg"
import epNhua from "@/public/factory/ep-nhua.jpg"
import khuon from "@/public/factory/khuon.jpg"
import voNhua from "@/public/factory/vo-nhua.jpg"
import laser from "@/public/factory/laser.jpg"
import kho from "@/public/factory/kho.jpg"
import pcba from "@/public/factory/pcba.jpg"

// Real photos of the partner factory, from its profile. Each one was checked
// by eye: no factory name, logo or signage is readable. Photos where the logo
// shows (silkscreen on PCBs, door signs) are left out on purpose. Captions and
// alt text never name the factory or its location.
export type Photo = { src: StaticImageData; alt: string; tag: string }

export const photos = {
  smt: { src: lineSmt, alt: "Line SMT: máy in kem hàn, SPI, hai máy gắp đặt và lò reflow", tag: "Line SMT · SPI + AOI" },
  assembly: { src: lapRap, alt: "Công nhân lắp ráp thành phẩm trên băng chuyền", tag: "Lắp ráp thành phẩm" },
  robot: { src: lineRobot, alt: "Line lắp ráp tự động có robot", tag: "Line lắp ráp robot" },
  meterTest: { src: kiemCongTo, alt: "Kỹ thuật viên vận hành bàn kiểm công tơ", tag: "Bàn kiểm công tơ" },
  testRoom: { src: phongKiem, alt: "Phòng kiểm tra với giá test lão hóa", tag: "Phòng kiểm tra" },
  molding: { src: epNhua, alt: "Máy ép nhựa có robot gắp", tag: "Ép nhựa · 250 tấn" },
  molds: { src: khuon, alt: "Khuôn ép nhựa xếp trên pallet", tag: "Khuôn ép" },
  housings: { src: voNhua, alt: "Vỏ nhựa công tơ sau khi ép", tag: "Vỏ nhựa ép tại xưởng" },
  laser: { src: laser, alt: "Máy khắc laser fiber", tag: "Khắc laser fiber" },
  warehouse: { src: kho, alt: "Kho thành phẩm sàn epoxy", tag: "Kho thành phẩm" },
  pcba: { src: pcba, alt: "Bo mạch PCBA công tơ điện tử sau lắp ráp", tag: "PCBA công tơ" },
} satisfies Record<string, Photo>
