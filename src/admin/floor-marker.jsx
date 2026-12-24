import { useRef, useState } from 'react'
import { Picture } from '../components/picture.jsx'
import { outlineFloors } from '../config/floor-outlines.js'

const dots = [
  ['left', 'top', 'Left end of the building, top of the highest flat'],
  ['corner', 'top', 'Near corner, top of the highest flat'],
  ['right', 'top', 'Right end of the building, top of the highest flat'],
  ['left', 'bottom', 'Left end of the building, bottom of floor 1'],
  ['corner', 'bottom', 'Near corner, bottom of floor 1'],
  ['right', 'bottom', 'Right end of the building, bottom of floor 1'],
]
const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
const keepInside = (value) => Math.min(100, Math.max(0, Number(value.toFixed(2))))
const zoom = 2.5
const lens = 144

// Shows what is under the finger, larger, in the corner that is out of the way.
function Magnifier({ picture, at: [x, y], frame }) {
  const middle = (part, size) => lens / 2 - (part / 100) * size * zoom
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute top-3 z-10 overflow-hidden rounded-full border-3 border-white bg-night shadow-lg ${x > 50 ? 'left-3' : 'right-3'}`}
      style={{
        width: lens,
        height: lens,
        backgroundImage: `url("${picture.src}")`,
        backgroundSize: `${frame.width * zoom}px ${frame.height * zoom}px`,
        backgroundPosition: `${middle(x, frame.width)}px ${middle(y, frame.height)}px`,
        backgroundRepeat: 'no-repeat',
        backgroundOrigin: 'content-box',
      }}
    >
      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-leaf" />
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-leaf" />
    </div>
  )
}

// Six dots to drag onto the building. The floors between them follow, in perspective.
export function FloorMarker({ picture, floors, corners, onChange }) {
  const frame = useRef(null)
  const [held, setHeld] = useState(null) // the dot being dragged

  const move = (wall, end, [x, y]) =>
    onChange({ ...corners, [wall]: { ...corners[wall], [end]: [keepInside(x), keepInside(y)] } })

  function grab(event, wall, end) {
    const box = frame.current.getBoundingClientRect()
    const [x, y] = corners[wall][end]
    event.currentTarget.setPointerCapture(event.pointerId)
    // The dot keeps its distance to the finger, so it does not jump.
    const offset = [event.clientX - (box.left + (x / 100) * box.width), event.clientY - (box.top + (y / 100) * box.height)]
    setHeld({ wall, end, offset, frame: { width: box.width, height: box.height } })
  }

  function drag(event) {
    if (!held) return
    const box = frame.current.getBoundingClientRect()
    move(held.wall, held.end, [
      ((event.clientX - held.offset[0] - box.left) / box.width) * 100,
      ((event.clientY - held.offset[1] - box.top) / box.height) * 100,
    ])
  }

  function nudge(event, wall, end) {
    const step = arrows[event.key]
    if (!step) return
    event.preventDefault()
    const size = event.shiftKey ? 1 : 0.2
    const [x, y] = corners[wall][end]
    move(wall, end, [x + step[0] * size, y + step[1] * size])
  }

  const outlines = outlineFloors(corners, floors)
  return (
    <div
      ref={frame}
      className="relative max-w-xl overflow-hidden bg-night select-none"
      style={{ aspectRatio: `${picture.width} / ${picture.height}` }}
    >
      <Picture image={picture} priority sizes="(min-width: 640px) 36rem, 100vw" className="absolute inset-0 size-full" />
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
        {outlines.map((outline) => (
          <polygon
            key={outline.join()}
            points={outline.map((point) => point.join(',')).join(' ')}
            className="fill-leaf/20 stroke-white"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {outlines.map((outline, index) => (
        <span
          key={outline.join()}
          aria-hidden="true"
          className="pointer-events-none absolute -translate-1/2 pt-0.5 text-lg leading-none font-bold text-white [text-shadow:0_1px_4px_#000]"
          style={{ left: `${(outline[0][0] + outline[1][0]) / 2}%`, top: `${(outline[0][1] + outline[1][1] + outline[4][1] + outline[5][1]) / 4}%` }}
        >
          {index + 1}
        </span>
      ))}
      {dots.map(([wall, end, label]) => {
        const [x, y] = corners[wall][end]
        const isHeld = held?.wall === wall && held.end === end
        return (
          <button
            key={label}
            type="button"
            aria-label={`${label}. Drag it, or use the arrow keys.`}
            onPointerDown={(event) => grab(event, wall, end)}
            onPointerMove={drag}
            onPointerUp={() => setHeld(null)}
            onPointerCancel={() => setHeld(null)}
            onKeyDown={(event) => nudge(event, wall, end)}
            className="absolute grid size-12 -translate-1/2 cursor-grab touch-none place-items-center rounded-full active:cursor-grabbing"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span
              className={`rounded-full border-3 border-white shadow-[0_0_0_1.5px_#151b45] ${wall === 'corner' ? 'bg-leaf' : 'bg-brick'} ${isHeld ? 'size-3 opacity-60' : 'size-5'}`}
            />
          </button>
        )
      })}
      {held && <Magnifier picture={picture} at={corners[held.wall][held.end]} frame={held.frame} />}
    </div>
  )
}
