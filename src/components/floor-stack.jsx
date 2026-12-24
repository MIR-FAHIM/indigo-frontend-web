import { flatStatuses } from '../config/project-status.js'

// The building as a stack of floors, coloured by whether each flat is free.
// Decorative: always show the count as text next to it.
export function FloorStack({ flats, onNight = false, className = '' }) {
  const topDown = [...flats].sort((a, b) => b.floor - a.floor)
  return (
    <span className={`flex flex-col gap-0.5 ${className}`} aria-hidden="true">
      {topDown.map((flat) => (
        <span
          key={flat.id}
          className={`w-full flex-1 ${flatStatuses[flat.status].swatch} ${onNight ? 'ring-1 ring-white/25' : ''}`}
        />
      ))}
    </span>
  )
}

export function FlatStatusKey({ tone = 'light', className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1 text-base ${tone === 'night' ? 'text-mist' : 'text-muted'} ${className}`}>
      {Object.entries(flatStatuses).map(([key, { label, swatch }]) => (
        <li key={key} className="flex items-center gap-2">
          <span
            className={`-mt-1 size-3 ${swatch} ${tone === 'night' ? 'ring-1 ring-white/50' : ''}`}
            aria-hidden="true"
          />
          {label}
        </li>
      ))}
    </ul>
  )
}
