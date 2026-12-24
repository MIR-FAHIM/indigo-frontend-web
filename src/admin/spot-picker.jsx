import { useId } from 'react'
import { Picture } from '../components/picture.jsx'
import { framing, shape } from '../projects/framing.js'

const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
const keepInside = (value) => Math.min(1, Math.max(0, Number(value.toFixed(3))))

// Tap the spot a design detail is about, and see what visitors will see.
export function SpotPicker({ picture, focus, onChange }) {
  const id = useId()
  const move = (x, y) => onChange({ ...focus, x: keepInside(x), y: keepInside(y) })

  function tap(event) {
    if (event.detail === 0) return // Enter or space, which have no place
    const box = event.currentTarget.getBoundingClientRect()
    move((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height)
  }

  function nudge(event) {
    const step = arrows[event.key]
    if (!step) return
    event.preventDefault()
    move(focus.x + step[0] * 0.01, focus.y + step[1] * 0.01)
  }

  return (
    <div>
      <div className="grid max-w-xl grid-cols-2 items-start gap-4">
        <div>
          <p className="mb-1.5 leading-snug font-semibold">Tap the detail</p>
          <button
            type="button"
            aria-label="The spot this detail is about. Tap the picture, or use the arrow keys."
            onClick={tap}
            onKeyDown={nudge}
            className="relative block w-full cursor-crosshair overflow-hidden bg-sky"
          >
            <Picture image={picture} sizes="(min-width: 640px) 18rem, 50vw" className="h-auto w-full" />
            <span
              className="absolute size-5 -translate-1/2 rounded-full border-3 border-white bg-leaf shadow-[0_0_0_6px_rgb(21_27_69/0.35)]"
              style={{ left: `${focus.x * 100}%`, top: `${focus.y * 100}%` }}
            />
          </button>
        </div>
        <div>
          <p className="mb-1.5 leading-snug font-semibold">Visitors see</p>
          <div className="relative overflow-hidden bg-night" style={{ aspectRatio: `1 / ${shape}` }}>
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 origin-top-left transition-transform duration-300 ease-settle"
              style={framing({ image: picture, focus })}
            >
              <Picture image={picture} sizes="(min-width: 640px) 40rem, 100vw" className="h-auto w-full" />
            </div>
          </div>
        </div>
      </div>
      <label htmlFor={id} className="mt-3 block font-semibold">
        How close
      </label>
      <input
        id={id}
        type="range"
        min="1"
        max="4"
        step="0.1"
        value={focus.zoom}
        onChange={(event) => onChange({ ...focus, zoom: Number(event.target.value) })}
        className="slider w-full max-w-xl"
      />
    </div>
  )
}
