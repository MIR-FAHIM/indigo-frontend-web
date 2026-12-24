import { useEffect, useRef, useState } from 'react'
import { flatStatuses } from '../config/project-status.js'
import { cutoutOf, garden } from './cutouts.js'

const onCutout = (outline) => outline.map(([x, y]) => [((x - garden.left) / garden.width) * 100, y])
const toClipPath = (outline) => `polygon(${outline.map(([x, y]) => `${x}% ${y}%`).join(', ')})`
const toPoints = (outline) => outline.map((point) => point.join(',')).join(' ')

// The building under the light of the moment. Every floor is a button, and the picked one has its lights on.
export function LitBuilding({ project, light, floor, onPick }) {
  const picture = cutoutOf(project)
  const photo = useRef(null)
  const [file, setFile] = useState(null)
  const picked = project.flats.find((flat) => flat.floor === floor)
  const dark = 1 - light.day

  // The shadows are cut with the same file that the browser chose for the picture.
  useEffect(() => {
    const { current } = photo
    const use = () => setFile(current.currentSrc)
    if (current.complete && current.currentSrc) use()
    current.addEventListener('load', use)
    return () => current.removeEventListener('load', use)
  }, [])

  const shape = file && `url("${file}") center / 100% 100%`
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-y-0" style={{ left: `${garden.left}%`, width: `${garden.width}%` }}>
        <img
          ref={photo}
          src={picture.src}
          srcSet={picture.srcset}
          sizes="(min-width: 1024px) 42rem, 88vw"
          width={picture.width}
          height={picture.height}
          alt={picture.alt}
          fetchPriority="high"
          className="absolute inset-0 size-full"
        />
        {file && (
          <div className="absolute inset-0" style={{ mask: shape, WebkitMask: shape }}>
            <div
              className="absolute inset-0 bg-[#0d1238] transition-opacity duration-500"
              style={{ opacity: dark * 0.74 }}
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(to_left,#f0a274,transparent_70%)] transition-opacity duration-500"
              style={{ opacity: light.glow * 0.42 }}
            />
          </div>
        )}
        {file && picked && (
          <div key={floor} className="absolute inset-0 animate-light">
            {/* The light that falls outside, and the home it comes from. */}
            <div className="absolute inset-0 blur-xl" style={{ opacity: dark * 0.6 }}>
              <div className="absolute inset-0 bg-lamp" style={{ clipPath: toClipPath(onCutout(picked.outline)) }} />
            </div>
            <img
              src={file}
              alt=""
              className="absolute inset-0 size-full brightness-115 saturate-120 sepia-30"
              style={{ clipPath: toClipPath(onCutout(picked.outline)) }}
            />
          </div>
        )}
      </div>

      {picked && (
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 size-full"
          aria-hidden="true"
        >
          <polygon
            points={toPoints(picked.outline)}
            className="fill-lamp/10 stroke-white"
            strokeWidth="2.5"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}

      {/* The floors themselves, for a mouse or a finger. The numbers beside them say the same to everybody else. */}
      {project.flats.map((flat) => (
        <button
          key={flat.id}
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => onPick(flat.floor)}
          className="absolute inset-0 cursor-pointer transition-colors hover:bg-white/20"
          style={{ clipPath: toClipPath(flat.outline) }}
        />
      ))}

      <ul>
        {project.flats.map(({ id, floor: number, status, outline }) => (
          <li
            key={id}
            className="absolute right-0 -translate-y-1/2 sm:-right-20 lg:-right-24"
            style={{ left: `${outline[3][0]}%`, top: `${(outline[2][1] + outline[3][1]) / 2}%` }}
          >
            <button
              type="button"
              aria-pressed={number === floor}
              aria-label={`Floor ${number}, ${flatStatuses[status].label.toLowerCase()}`}
              onClick={() => onPick(number)}
              className="group flex h-9 w-full items-center text-white sm:h-11"
            >
              <span className="h-px flex-1 bg-white/60 group-hover:bg-white group-aria-pressed:h-0.5 group-aria-pressed:bg-white" />
              <span className="flex w-8 items-center justify-center gap-1.5 rounded-sm pt-1.5 pb-1 sm:w-22 bg-night/60 text-lg leading-none font-semibold transition-colors group-hover:bg-night group-aria-pressed:bg-white group-aria-pressed:text-night">
                <span className="hidden sm:inline">Floor</span> {number}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
