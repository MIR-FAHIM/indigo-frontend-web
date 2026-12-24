import { useImperativeHandle, useRef, useState } from 'react'
import { Icon } from './icon.jsx'
import { Picture } from './picture.jsx'

function ControlButton({ icon, label, disabled, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-sm border border-white/30 transition-colors enabled:hover:border-white enabled:hover:bg-white/10 disabled:opacity-35"
    >
      <Icon name={icon} />
    </button>
  )
}

// Shows pictures full screen, to swipe through. Call `ref.current.open(position)` to start.
export function PictureViewer({ ref, images }) {
  const dialog = useRef(null)
  const strip = useRef(null)
  const heading = useRef(null) // the picture we are scrolling to, while on the way
  const [index, setIndex] = useState(0)

  function open(position) {
    heading.current = null
    dialog.current.showModal()
    strip.current.scrollTo({ left: position * strip.current.clientWidth, behavior: 'instant' })
    setIndex(position)
  }

  useImperativeHandle(ref, () => ({ open }))

  function show(position) {
    if (position < 0 || position >= images.length) return
    heading.current = position
    setIndex(position)
    strip.current.scrollTo({ left: position * strip.current.clientWidth })
  }

  // Follow the visitor's own swipes, but not the pictures passed on the way to one.
  function onScroll({ currentTarget: { scrollLeft, clientWidth } }) {
    const position = Math.round(scrollLeft / clientWidth)
    if (heading.current === null) setIndex(position)
    else if (heading.current === position) heading.current = null
  }

  function takeOver() {
    heading.current = null
  }

  function onKeyDown(event) {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!step) return
    event.preventDefault()
    show(index + step)
  }

  return (
    <>
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- arrow keys are a shortcut for the buttons */}
      <dialog
        ref={dialog}
        aria-label="Pictures"
        onKeyDown={onKeyDown}
        className="panel on-night m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-night text-white"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 p-3 sm:p-5">
            <p className="pl-1 text-lg font-semibold" aria-live="polite">
              {index + 1} of {images.length}
            </p>
            <div className="flex gap-2">
              <ControlButton icon="back" label="Previous picture" disabled={index === 0} onClick={() => show(index - 1)} />
              <ControlButton
                icon="arrow"
                label="Next picture"
                disabled={index === images.length - 1}
                onClick={() => show(index + 1)}
              />
              <ControlButton icon="close" label="Close" onClick={() => dialog.current.close()} />
            </div>
          </div>
          <ul
            ref={strip}
            onScroll={onScroll}
            onPointerDown={takeOver}
            onWheel={takeOver}
            className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden [scrollbar-width:none] motion-safe:scroll-smooth"
          >
            {images.map((image) => (
              <li key={image.src} className="flex h-full w-full shrink-0 snap-center flex-col items-center gap-3 px-3 pb-4">
                <Picture image={image} fit="contain" sizes="100vw" className="min-h-0 w-full flex-1" />
                <p className="max-w-2xl text-center text-mist">{image.alt}</p>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  )
}
