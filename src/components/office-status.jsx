import { useSyncExternalStore } from 'react'
import { officeStatus } from '../config/office-hours.js'

function everyFewSeconds(notify) {
  const timer = setInterval(notify, 5000)
  return () => clearInterval(timer)
}
const minuteNow = () => Math.floor(Date.now() / 60_000)
const whileBuilding = () => null

// Whether the office is open this minute. Left out of the ready-made HTML, which has no "now".
export function OfficeStatus() {
  const minute = useSyncExternalStore(everyFewSeconds, minuteNow, whileBuilding)
  if (minute === null) return <p className="min-h-14" />
  const { isOpen, text, dhakaTime } = officeStatus(minute)
  return (
    <p className="min-h-14 leading-normal">
      <span className="flex items-center gap-2.5 text-xl font-semibold">
        <span className={`-mt-1 size-4 shrink-0 ${isOpen ? 'bg-leaf' : 'bg-brick'}`} aria-hidden="true" />
        {text}
      </span>
      <span className="text-muted">{dhakaTime}</span>
    </p>
  )
}
