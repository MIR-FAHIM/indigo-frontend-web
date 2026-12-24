import { useId } from 'react'
import { flatStatuses } from '../config/project-status.js'
import { Picture } from './picture.jsx'

const toPoints = (outline) => outline.map((point) => point.join(',')).join(' ')
const toClipPath = (outline) => `polygon(${outline.map(([x, y]) => `${x}% ${y}%`).join(', ')})`

// A photo of the building in which every floor is a button. The picked floor is
// shown in full light while the rest is dimmed and tinted by availability.
export function BuildingPicture({ project, floor, onPick }) {
  const maskId = useId()
  const { floor_picture: picture, flats } = project
  const picked = flats.find((flat) => flat.floor === floor)
  const labelX = Math.min(...flats.flatMap(({ outline }) => outline.map(([x]) => x))) - 6

  return (
    <div
      className="relative overflow-hidden bg-indigo-dark"
      style={{ aspectRatio: `${picture.width} / ${picture.height}` }}
    >
      <Picture
        key={picture.src}
        image={picture}
        sizes="(min-width: 1024px) 34rem, 66vw"
        className="absolute inset-0 size-full"
      />

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
      >
        <mask id={maskId}>
          <rect width="100" height="100" fill="#fff" />
          <polygon points={toPoints(picked.outline)} fill="#000" />
        </mask>
        <g mask={`url(#${maskId})`}>
          <rect width="100" height="100" className="fill-night/45" />
          {flats.map((flat) => (
            <polygon
              key={flat.id}
              points={toPoints(flat.outline)}
              className={`stroke-white/40 ${flatStatuses[flat.status].tint}`}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
        <polygon
          points={toPoints(picked.outline)}
          className="fill-none stroke-white"
          strokeWidth="3"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {flats.map((flat) => (
        <button
          key={flat.id}
          type="button"
          onClick={() => onPick(flat.floor)}
          aria-label={`${flat.name}, ${flatStatuses[flat.status].label.toLowerCase()}`}
          aria-pressed={flat.floor === floor}
          className="absolute inset-0 cursor-pointer transition-colors hover:bg-white/25 focus-visible:bg-white/50"
          style={{ clipPath: toClipPath(flat.outline) }}
        />
      ))}

      {flats.map((flat) => {
        const middle = (flat.outline[0][1] + flat.outline[5][1]) / 2
        return (
          <span
            key={flat.id}
            aria-hidden="true"
            className={`pointer-events-none absolute -translate-1/2 pt-0.5 text-lg leading-none font-bold text-white transition-opacity lg:text-xl ${flat.floor === floor ? '' : 'opacity-70'}`}
            style={{ left: `${labelX}%`, top: `${middle}%` }}
          >
            {flat.floor}
          </span>
        )
      })}
    </div>
  )
}
