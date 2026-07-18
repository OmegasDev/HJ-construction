import { useState } from "react"
import { X, ZoomIn } from "lucide-react"
import { projects } from "@/content/projects"

interface GalleryProps {
  limit?: number
}

export default function Gallery({ limit }: GalleryProps) {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string } | null>(null)

  // Use project images + supplementary Unsplash images
  const galleryItems = [
    ...projects.map((p) => ({ src: p.image, alt: p.title, category: p.category })),
    {
      src: "/images/ceil.jpg",
      alt: "Gypsum ceiling installation in Freetown",
      category: "Gypsum Ceiling",
    },
    {
      src: "/images/paints.jpg",
      alt: "Professional painting services in Sierra Leone",
      category: "Painting",
    },
    {
      src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop&auto=format",
      alt: "Premium tiling work in Freetown",
      category: "Tiling",
    },
    {
      src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop&auto=format",
      alt: "Interior finishing project Sierra Leone",
      category: "Interior",
    },
    {
     src: "/images/industrial.jpg",
      alt: "Commercial building construction Freetown",
      category: "Commercial",
    },
    {
     src: "/images/paint.jpg",
      alt: "Residential construction Sierra Leone",
      category: "Residential",
    },
  ]

  const displayed = limit ? galleryItems.slice(0, limit) : galleryItems

  return (
    <>
      {/* Masonry gallery */}
      <div
        className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3"
        role="list"
        aria-label="HJ Construction project gallery"
      >
        {displayed.map((item, i) => (
          <div
            key={i}
            className="break-inside-avoid group relative overflow-hidden cursor-pointer bg-dark-card"
            role="listitem"
            onClick={() => setLightboxImg({ src: item.src, alt: item.alt })}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                setLightboxImg({ src: item.src, alt: item.alt })
              }
            }}
            tabIndex={0}
            aria-label={`View: ${item.alt}`}
          >
            <img
              src={item.src}
              alt={item.alt}
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center flex-col gap-2">
              <ZoomIn size={24} className="text-gold" />
              <p className="text-white text-[10px] font-bold tracking-widest uppercase">
                {item.category}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-100 bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={() => setLightboxImg(null)}
        >
          <button
            className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightboxImg(null)}
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>
          <img
            src={lightboxImg.src}
            alt={lightboxImg.alt}
            className="max-w-full max-h-[90vh] object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-wide text-center">
            {lightboxImg.alt}
          </p>
        </div>
      )}
    </>
  )
}
