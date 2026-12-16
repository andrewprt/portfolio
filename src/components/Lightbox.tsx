import { useEffect, useRef } from 'react'
import type { Feature, Screen } from '../data/portfolio'

interface Props {
  feature: Feature
  screens: Screen[]
  index: number
  onIndex: (index: number) => void
  onClose: () => void
}

export function Lightbox({ feature, screens, index, onIndex, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const screen = screens[index]
  const step = (by: number) => onIndex((index + by + screens.length) % screens.length)

  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={`${feature.name}, ${screen.title}`}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (screens.length < 2) return
        if (e.key === 'ArrowRight') step(1)
        if (e.key === 'ArrowLeft') step(-1)
      }}
    >
      <div className="lightbox-bar">
        <p>
          <strong>{feature.name}</strong> {screen.title}
        </p>
        {screens.length > 1 && (
          <>
            <button type="button" onClick={() => step(-1)}>
              Previous
            </button>
            <button type="button" onClick={() => step(1)}>
              Next
            </button>
          </>
        )}
        <button type="button" onClick={() => ref.current?.close()}>
          Close
        </button>
      </div>
      <div className="lightbox-image">
        <img src={screen.src} alt={`Screenshot of ${feature.name}, ${screen.title}`} />
      </div>
    </dialog>
  )
}
