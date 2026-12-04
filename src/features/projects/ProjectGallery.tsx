import { useEffect, useRef, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

export function ProjectGallery({ images, title }: { images: string[]; title: string }) {
  const [selected, setSelected] = useState(0)
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="project-gallery">
      <div className="project-images-stack" role="group" aria-label="Project screenshots">
        {images.map((src, index) => {
          const offset = (index - selected + images.length) % images.length
          return (
            <div key={`${src}-${index}`} className={`project-image-card${offset === 0 ? ' active' : ''}`}
              inert={offset !== 0}
              aria-hidden={offset !== 0}
              style={{
                transform: `translateX(-50%) translateY(${offset * 6}px) rotate(${offset === 0 ? 0 : offset === 1 ? 2.5 : -2.5}deg)`,
                zIndex: images.length - offset,
                opacity: offset > 2 ? 0 : 1,
                pointerEvents: offset === 0 ? 'auto' : 'none',
              }}>
              <button type="button" className="project-image-cycle" aria-label={images.length > 1 ? `Screenshot ${index + 1} of ${images.length}; show next screenshot` : `Enlarge ${title} screenshot`}
                onClick={() => images.length > 1 ? setSelected((value) => (value + 1) % images.length) : setExpanded(true)}>
                <img src={src} alt={`${title} — screenshot ${index + 1}`} />
              </button>
              <button type="button" className="project-image-zoom-trigger" aria-label={`Enlarge ${title} screenshot ${index + 1}`} onClick={() => setExpanded(true)}>
                <ZoomIn size={20} aria-hidden="true" />
              </button>
            </div>
          )
        })}
      </div>
      {expanded && <ImageZoom src={images[selected]} title={`${title} — screenshot ${selected + 1}`} selected={selected} count={images.length}
        onStep={(direction) => setSelected((value) => (value + direction + images.length) % images.length)}
        onClose={() => setExpanded(false)} />}
    </div>
  )
}

function ImageZoom({ src, title, selected, count, onStep, onClose }: {
  src: string
  title: string
  selected: number
  count: number
  onStep: (direction: number) => void
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    const previous = document.activeElement
    element.showModal()
    return () => {
      element.close()
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog ref={dialog} className="project-image-zoom" aria-label={title} onKeyDown={(event) => {
      event.stopPropagation()
      if (!event.altKey && !event.ctrlKey && !event.metaKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault()
        onStep(event.key === 'ArrowLeft' ? -1 : 1)
      }
    }} onCancel={(event) => { event.preventDefault(); event.stopPropagation(); onClose() }} onClick={(event) => { event.stopPropagation(); if (event.target === event.currentTarget) onClose() }}>
      <div className="project-image-zoom-toolbar">
        <span role="status" aria-live="polite">{selected + 1} / {count}{count > 1 && ' · Click picture for next'}</span>
        <button type="button" autoFocus className="button button-secondary" aria-label="Close enlarged image" onClick={onClose}><X size={20} aria-hidden="true" /></button>
      </div>
      <button type="button" className="project-image-zoom-viewport" aria-label={count > 1 ? `${title}; show next screenshot` : title} onClick={() => onStep(1)}>
        <img src={src} alt={title} />
      </button>
    </dialog>
  )
}
