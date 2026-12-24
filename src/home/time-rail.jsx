import { useId } from 'react'
import { clock } from '../config/clock.js'

const lastStep = 24 * 60 - 10
// The middle of the slider's thumb travels one rem less than the rail on both sides.
const onRail = (time) => `calc(1rem + (100% - 2rem) * ${time / lastStep})`

// A whole day in Dhaka on one rail, with the light part marked. `sun` is [sunrise, sunset].
export function TimeRail({ time, sun, isNow, onChange, onNow }) {
  const id = useId()
  const [rise, set] = sun
  const light = `linear-gradient(to right, transparent ${onRail(rise)}, var(--color-lamp) ${onRail(rise)} ${onRail(set)}, transparent ${onRail(set)})`
  return (
    <div>
      <div className="flex min-h-12 items-center justify-between gap-x-5 text-lg">
        <label htmlFor={id} className={isNow ? 'pt-1 text-mist' : 'sr-only'}>
          {isNow ? 'Dhaka, right now' : 'Time in Dhaka'}
        </label>
        {!isNow && (
          <button
            type="button"
            onClick={onNow}
            className="min-h-11 pt-1 font-semibold underline underline-offset-4 hover:no-underline"
          >
            Back to now
          </button>
        )}
        <output htmlFor={id} className="display pt-1 text-3xl whitespace-nowrap">
          {clock(time)}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min="0"
        max={lastStep}
        step="10"
        value={time}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={clock(time)}
        className="slider block w-full text-white [--thumb:var(--color-leaf)]"
        style={{
          backgroundImage: `${light}, linear-gradient(rgb(255 255 255 / 0.35), rgb(255 255 255 / 0.35))`,
          backgroundPosition: 'center',
          backgroundSize: '100% 4px',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <p className="relative h-6 text-base leading-tight text-mist">
        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: onRail(rise) }}>
          Sunrise<span className="hidden sm:inline"> {clock(rise)}</span>
        </span>
        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: onRail(set) }}>
          Sunset<span className="hidden sm:inline"> {clock(set)}</span>
        </span>
      </p>
    </div>
  )
}
