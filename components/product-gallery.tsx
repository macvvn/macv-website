"use client"

import { useState } from "react"
import Image from "next/image"
import { ProductSketch } from "@/components/product-sketch"

interface ProductGalleryProps {
  images?: string[]
  image?: string
  name: string
  subcategory: string
  slug: string
}

export default function ProductGallery({ images, image, name, subcategory, slug }: ProductGalleryProps) {
  const allImages = images && images.length > 0 ? images : image ? [image] : []
  const [active, setActive] = useState(0)

  if (allImages.length === 0) {
    return (
      <div className="aspect-square border border-border bg-muted/30 p-6 md:p-10 flex items-center justify-center overflow-hidden">
        <div className="w-full h-full text-foreground/55">
          <ProductSketch subcategory={subcategory} slug={slug} />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="aspect-square border border-border bg-muted/30 overflow-hidden">
        <Image
          src={allImages[active]}
          alt={`${name} ${active + 1}`}
          width={600}
          height={600}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {allImages.length > 1 && (
        <div className="flex gap-2">
          {allImages.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-20 h-20 border overflow-hidden shrink-0 transition-colors ${
                i === active ? "border-primary" : "border-border hover:border-foreground/40"
              }`}
            >
              <Image
                src={src}
                alt={`${name} thumbnail ${i + 1}`}
                width={80}
                height={80}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
