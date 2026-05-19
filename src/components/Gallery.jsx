import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
import playClickSound from '../utils/playClickSound'

export default function Gallery({ images = [] }) {
  const [openIndex, setOpenIndex] = useState(null)
  const selected = openIndex !== null ? images[openIndex] : null

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpenIndex(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  if (!images.length) {
    return (
      <div className="rounded-lg border border-dashed border-brand-aqua/40 bg-white p-8 text-center text-slate-600">
        Galeri görselleri admin panelden eklendiğinde burada yayınlanır.
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={image.id || image.title}
            type="button"
            onClick={() => {
              playClickSound()
              setOpenIndex(index)
            }}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-200 text-left shadow-soft"
          >
            <img
              src={image.image}
              alt={image.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-brand-blue">
              {image.category}
            </span>
            <span className="absolute bottom-4 left-4 right-4 text-sm font-bold text-white">
              {image.title}
            </span>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setOpenIndex(null)}
        >
          <div className="relative max-h-[88vh] w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => {
                playClickSound()
                setOpenIndex(null)
              }}
              className="absolute -top-12 right-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-navy shadow-soft"
              aria-label="Galeriyi kapat"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[82vh] w-full rounded-lg object-contain shadow-lift"
            />
            <div className="mt-3 flex flex-wrap items-center gap-3 text-white">
              <span className="rounded-full bg-brand-aqua px-3 py-1 text-xs font-bold">{selected.category}</span>
              <strong>{selected.title}</strong>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
