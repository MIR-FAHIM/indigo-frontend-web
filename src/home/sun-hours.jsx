import { useMemo } from 'react'
import { useMinuteNow } from '../components/use-minute-now.js'
import { clock } from '../config/clock.js'
import { startOfDay, sunOnFront } from '../config/sun.js'

const [opens, closes] = [5 * 60, 19 * 60] // the rail runs from 5 am to 7 pm
const at = (time) => ((time - opens) / (closes - opens)) * 100

// When the sun reaches the front of a building today. Empty until the browser knows the day.
export function SunHours({ facing }) {
  const now = useMinuteNow()
  const day = now === null ? null : startOfDay(now)
  const parts = useMemo(() => (day === null ? null : sunOnFront(facing, day)), [day, facing])
  if (day !== null && !parts) return null

  return (
    <div className="min-h-32">
      {parts && (
        <>
          <p className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="text-mist">Sun on the front today</span>
            <span className="text-lg font-semibold">
              {parts.map(([from, to]) => `${clock(from)} to ${clock(to)}`).join(', ') || 'None'}
            </span>
          </p>
          <div className="relative mt-2 h-3 rounded-sm bg-white/12" aria-hidden="true">
            {parts.map(([from, to]) => (
              <span
                key={from}
                className="absolute inset-y-0 rounded-sm bg-lamp transition-[left,width] duration-500 ease-settle"
                style={{ left: `${at(from)}%`, width: `${at(to) - at(from)}%` }}
              />
            ))}
            <span className="absolute -inset-y-1 left-1/2 w-px bg-white/60" />
          </div>
          <p className="mt-1.5 flex justify-between text-base leading-tight text-mist" aria-hidden="true">
            <span>5 am</span>
            <span>Noon</span>
            <span>7 pm</span>
          </p>
          <p className="mt-2 text-base leading-snug text-mist">Counted for Dhaka, with nothing tall standing in front.</p>
        </>
      )}
    </div>
  )
}
