import { plotSize, roadSides, roadWidths, sqftPerKatha } from '../config/land-options.js'

// The drawing covers 180 by 180 feet, with the plot in the middle and north at the top.
const view = 180
const middle = view / 2

// The part of the drawing that switches each side's road on and off, and where its label sits.
const areas = {
  north: { shape: 'polygon(0 0, 100% 0, 50% 50%)', label: 'items-start justify-center' },
  east: { shape: 'polygon(100% 0, 100% 100%, 50% 50%)', label: 'items-center justify-end' },
  south: { shape: 'polygon(0 100%, 100% 100%, 50% 50%)', label: 'items-end justify-center' },
  west: { shape: 'polygon(0 0, 0 100%, 50% 50%)', label: 'items-center justify-start' },
}

// Edges of the plots next door, going outwards from this one and skipping the road.
function neighbourEdges(from, step) {
  const edges = []
  for (let edge = from; edge > 0 && edge < view; edge += step) edges.push(edge)
  return edges
}

const isAcross = (side) => side === 'north' || side === 'south'

// Where a road's near edge is, measured from the top or from the left.
function roadEdge(side, { start, end, feet }) {
  return side === 'north' || side === 'west' ? start - feet : end
}

function Road({ side, plot }) {
  const { feet } = plot
  const edge = roadEdge(side, plot)
  const centre = edge + feet / 2
  const box = isAcross(side)
    ? { x: 0, y: edge, width: view, height: feet }
    : { x: edge, y: 0, width: feet, height: view }
  const line = isAcross(side)
    ? { x1: 0, x2: view, y1: centre, y2: centre }
    : { x1: centre, x2: centre, y1: 0, y2: view }
  return (
    <g>
      <rect {...box} className="fill-night" />
      <line {...line} strokeWidth="1" strokeDasharray="6 5" className="stroke-white/60" />
    </g>
  )
}

// Written along the road, at an end that no other road crosses.
function RoadName({ side, sides, plot, children }) {
  const centre = roadEdge(side, plot) + plot.feet / 2
  const [first, last] = isAcross(side) ? ['west', 'east'] : ['south', 'north']
  const isFirstFree = !sides.includes(first)
  const isLastFree = !sides.includes(last)
  const along = isFirstFree ? 7 : isLastFree ? view - 7 : plot.start
  return (
    <text
      x={along}
      y={centre}
      // Upright roads read from the bottom of the drawing to the top.
      transform={isAcross(side) ? undefined : `translate(0 ${view}) rotate(-90)`}
      textAnchor={!isFirstFree && isLastFree ? 'end' : 'start'}
      dominantBaseline="central"
      fontSize="8"
      strokeWidth="7"
      className="fill-white stroke-night font-semibold [paint-order:stroke]"
    >
      {children}
    </text>
  )
}

// The owner's plot seen from above. Tapping a side of the drawing puts a road there.
export function PlotDrawing({ katha, sides, width, plate, onSidesChange }) {
  const side = Math.sqrt(katha * sqftPerKatha)
  const start = middle - side / 2
  const end = middle + side / 2
  const road = roadWidths.find(({ key }) => key === width)
  const { feet } = road
  const gap = (key) => (sides.includes(key) ? feet : 0)
  const columns = [...neighbourEdges(start - gap('west'), -side), ...neighbourEdges(end + gap('east'), side)]
  const rows = [...neighbourEdges(start - gap('north'), -side), ...neighbourEdges(end + gap('south'), side)]
  const widthLabel = width === 'unknown' ? '' : road.label.replace(' or more', '+')
  const roadName = [plate.road.trim() && `Road ${plate.road.trim()}`, widthLabel].filter(Boolean).join(', ')
  const plotName = plate.plot.trim() && `Plot ${plate.plot.trim()}`

  function toggle(key) {
    onSidesChange(sides.includes(key) ? sides.filter((item) => item !== key) : [...sides, key])
  }

  return (
    <fieldset>
      <legend className="text-xl font-semibold">Which sides have a road?</legend>
      <p className="mt-1 text-muted">Tap every side of the plot with a road.</p>
      <div className="relative mt-4 aspect-square overflow-hidden rounded-sm bg-leaf text-night select-none">
        <svg viewBox={`0 0 ${view} ${view}`} className="absolute inset-0 size-full" aria-hidden="true">
          <g strokeWidth="0.7" className="stroke-night/35">
            {columns.map((x) => (
              <line key={x} x1={x} x2={x} y1="0" y2={view} />
            ))}
            {rows.map((y) => (
              <line key={y} x1="0" x2={view} y1={y} y2={y} />
            ))}
          </g>
          {sides.map((key) => (
            <Road key={key} side={key} plot={{ start, end, feet }} />
          ))}
          {sides.length > 0 && roadName && (
            <RoadName side={sides[0]} sides={sides} plot={{ start, end, feet }}>
              {roadName}
            </RoadName>
          )}
        </svg>
        {roadSides.map(({ key, label }) => (
          <label
            key={key}
            className={`absolute inset-0 flex cursor-pointer p-2.5 transition-colors hover:bg-white/20 ${areas[key].label}`}
            style={{ clipPath: areas[key].shape }}
          >
            <input
              type="checkbox"
              name="sides"
              className="peer sr-only"
              checked={sides.includes(key)}
              onChange={() => toggle(key)}
            />
            <span className="rounded-sm border border-dashed border-night px-3 pt-2 pb-1 leading-none font-semibold peer-checked:border-solid peer-checked:border-night peer-checked:bg-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-indigo">
              {label}
            </span>
          </label>
        ))}
        <div
          className="absolute flex flex-col items-center justify-center border-2 border-night bg-white text-center leading-tight transition-[inset] duration-300 ease-settle"
          style={{ inset: `${(start / view) * 100}%` }}
        >
          <span className="font-bold whitespace-nowrap sm:text-lg sm:leading-tight">{plotSize(katha).label}</span>
          {plotName && <span className="text-sm leading-tight whitespace-nowrap sm:text-base sm:leading-tight">{plotName}</span>}
        </div>
      </div>
      <p className="mt-3 text-base text-muted">Seen from above, with north at the top. Drawn to scale as a square plot.</p>
    </fieldset>
  )
}
