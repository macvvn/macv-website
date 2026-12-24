import { isDraft } from "@/lib/site"
import type { Txt } from "@/lib/content"

/**
 * Renders a piece of copy. Copy written as { c: "..." } in lib/content.ts is a
 * draft value that MACV has not confirmed yet: in draft mode it is highlighted
 * so reviewers can see exactly what needs checking.
 */
export function T({ v }: { v: Txt }) {
  if (typeof v === "string") return <>{v}</>
  if (!isDraft) return <>{v.c}</>
  return (
    <mark className="to-confirm" title="Cần xác nhận / To be confirmed by MACV">
      {v.c}
    </mark>
  )
}

/** Inline wrapper for unconfirmed copy written directly in a page. */
export function C({ children }: { children: React.ReactNode }) {
  if (!isDraft) return <>{children}</>
  return (
    <mark className="to-confirm" title="Cần xác nhận / To be confirmed by MACV">
      {children}
    </mark>
  )
}
