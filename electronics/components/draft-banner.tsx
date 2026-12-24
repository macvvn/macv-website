import { isDraft } from "@/lib/site"

export default function DraftBanner() {
  if (!isDraft) return null
  return (
    <div className="bg-ink px-6 py-2 text-center text-xs leading-relaxed text-white">
      <strong className="font-medium">BẢN NHÁP, CHỜ DUYỆT.</strong> Trang này chưa công khai và không được Google index.
    </div>
  )
}
