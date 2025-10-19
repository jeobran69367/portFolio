"use client"
import { useState, useEffect, KeyboardEvent } from 'react'

type Props = {
  images?: string[]
}

export default function Lightbox({ images = [] }: Props) {
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return
      const key = (e as KeyboardEvent).key
      if (key === 'ArrowRight') setIndex((s) => Math.min(s + 1, images.length - 1))
      if (key === 'ArrowLeft') setIndex((s) => Math.max(s - 1, 0))
      if (key === 'Escape') setOpen(false)
    }
    const handler: (e: KeyboardEvent) => void = (e) => onKey(e)
    window.addEventListener('keydown', handler as unknown as EventListener)
    return () => {
      window.removeEventListener('keydown', handler as unknown as EventListener)
    }
  }, [open, images.length])

  if (!images.length) return null

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {images.map((src, i) => (
          <img key={i} src={src} alt={`media-${i}`} className="h-40 object-cover rounded cursor-pointer" onClick={() => { setIndex(i); setOpen(true) }} />
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
          <button aria-label="close" className="absolute right-6 top-6 text-white text-2xl" onClick={() => setOpen(false)}>✕</button>
          <button aria-label="prev" className="absolute left-6 text-white text-2xl" onClick={() => setIndex((s) => Math.max(s - 1, 0))}>‹</button>
          <img src={images[index]} alt={`light-${index}`} className="max-h-[80vh] max-w-[90vw] object-contain" />
          <button aria-label="next" className="absolute right-6 text-white text-2xl" onClick={() => setIndex((s) => Math.min(s + 1, images.length - 1))}>›</button>
        </div>
      )}
    </div>
  )
}
