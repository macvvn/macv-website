import Image from "next/image"
import type { Photo } from "@/lib/photos"

// A factory photo with a mono tag in the corner, like a label on a line.
export default function PhotoFrame({
  p,
  className = "",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority = false,
}: {
  p: Photo
  className?: string
  sizes?: string
  priority?: boolean
}) {
  return (
    <figure className={`relative overflow-hidden bg-board ${className}`}>
      <Image src={p.src} alt={p.alt} sizes={sizes} priority={priority} placeholder="blur" className="h-full w-full object-cover" />
      <figcaption className="absolute bottom-0 left-0 flex items-center gap-2 bg-board/90 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-board-text">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-copper-bright" />
        {p.tag}
      </figcaption>
    </figure>
  )
}
