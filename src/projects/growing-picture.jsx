import { useId, useRef, useState } from 'react'
import { Picture } from '../components/picture.jsx'
import { useReached } from '../components/use-reached.js'
import { blueprintFilter } from './blueprint-lines.jsx'
import { canGrow, heightLine, lastStep, stepToday, words } from './building-steps.js'

const acrossPicture = ([left, middle, right]) => [[0, left[1]], left, middle, right, [100, right[1]]]
const toClipPath = (points) => `polygon(${points.map(([x, y]) => `${x}% ${y}%`).join(', ')})`

// The height of the line above a point of the picture, to find the floor under a finger.
function heightAt(points, x) {
  const index = Math.max(1, points.findIndex(([end]) => end >= x))
  const [[x1, y1], [x2, y2]] = [points[index - 1], points[index]]
  return x2 === x1 ? y1 : y1 + ((y2 - y1) * (x - x1)) / (x2 - x1)
}

// The middle of the slider's thumb travels one rem less than the rail on both sides.
const onRail = (part) => `calc(1rem + (100% - 2rem) * ${part})`

// The building in full colour up to the floor that stands, and as a drawing above it. Visitors build it
// with the slider, or by tapping a floor. Without that knowledge it is just a picture.
export function GrowingPicture({ project }) {
  if (canGrow(project)) return <Growing project={project} />
  const { cover_image: cover } = project
  return cover && <Picture image={cover} sizes={sizes} className="aspect-2/3 w-full bg-sky" />
}

const sizes = '(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 62vw'

function Growing({ project }) {
  const id = useId()
  const frame = useRef(null)
  const isReached = useReached(frame)
  const [chosen, setChosen] = useState(null)
  const { floor_picture: picture, name } = project
  const today = stepToday(project)
  const last = lastStep(project)
  const step = chosen ?? (isReached ? today : 0)
  const line = acrossPicture(heightLine(project, step))

  function pickAt(event) {
    const box = event.currentTarget.getBoundingClientRect()
    const [x, y] = [((event.clientX - box.left) / box.width) * 100, ((event.clientY - box.top) / box.height) * 100]
    const steps = Array.from({ length: last + 1 }, (_, index) => index)
    const distance = (index) => Math.abs(heightAt(acrossPicture(heightLine(project, index)), x) - y)
    setChosen(steps.reduce((best, index) => (distance(index) < distance(best) ? index : best)))
  }

  return (
    <div>
      <div
        ref={frame}
        onPointerUp={pickAt}
        onPointerMove={(event) => event.pointerType === 'mouse' && event.buttons === 1 && pickAt(event)}
        className="blueprint relative cursor-row-resize overflow-hidden bg-indigo select-none"
        style={{ aspectRatio: (picture.width / picture.height).toFixed(2) }}
      >
        <div className="absolute -inset-0.5" style={{ filter: blueprintFilter }}>
          <Picture image={{ ...picture, alt: '' }} sizes={sizes} className="size-full" />
        </div>
        <Picture
          image={picture}
          sizes={sizes}
          className="pointer-events-none absolute inset-0 size-full transition-[clip-path] duration-900 ease-settle"
          style={{ clipPath: toClipPath([...line, [100, 100], [0, 100]]) }}
        />
        <div
          className={`absolute inset-0 bg-leaf transition-[clip-path,opacity] duration-900 ease-settle ${step === 0 || step === last ? 'opacity-0' : ''}`}
          style={{ clipPath: toClipPath([...line, ...line.map(([x, y]) => [x, y + 0.55]).toReversed()]) }}
        />
      </div>

      <div className="mt-3 flex min-h-11 items-center justify-between gap-4">
        <label htmlFor={id} className="sr-only">
          How high {name} is
        </label>
        <output htmlFor={id} className="pt-1 text-xl leading-none font-semibold text-indigo">
          {step === today && 'Today: '}
          {step === today ? words(project, step).toLowerCase() : words(project, step)}
        </output>
        {step !== today && chosen !== null && (
          <button
            type="button"
            onClick={() => setChosen(null)}
            className="min-h-11 pt-1 font-semibold text-indigo underline underline-offset-4 hover:no-underline"
          >
            Back to today
          </button>
        )}
      </div>
      <input
        id={id}
        type="range"
        min="0"
        max={last}
        value={step}
        onChange={(event) => setChosen(Number(event.target.value))}
        aria-valuetext={`${words(project, step)}${step === today ? ', as it is today' : ''}`}
        className="slider block w-full text-indigo [--thumb:var(--color-leaf)]"
      />
      <p className="relative flex justify-between text-base leading-tight text-muted" aria-hidden="true">
        <span>On paper</span>
        <span className="absolute -top-3.5 h-2.5 w-0.5 -translate-x-1/2 bg-indigo" style={{ left: onRail(today / last) }} />
        <span>Finished</span>
      </p>
    </div>
  )
}
