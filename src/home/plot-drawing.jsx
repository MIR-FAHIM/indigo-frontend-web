import { sideOf } from '../config/land-options.js'

// A drawing in depth, measured in feet: `along` the road, `back` from the road and `up`.
const slant = Math.cos(Math.PI / 6)
const point = (along, back, up = 0) => `${((along + back) * slant).toFixed(1)} ${((along - back) / 2 - up).toFixed(1)}`
const shape = (...corners) => `M${corners.map((corner) => point(...corner)).join('L')}Z`
const line = (from, to) => `M${point(...from)}L${point(...to)}`

const road = { from: -78, to: 128, width: 24 }
const floorHeight = 10
const gapToPlot = 14

// A box with the three sides that can be seen.
function Box({ along, back, up, wide, deep, high, front, side, top }) {
  const [right, rear, roof] = [along + wide, back + deep, up + high]
  return (
    <>
      <path d={shape([along, back, up], [right, back, up], [right, back, roof], [along, back, roof])} className={front} />
      <path d={shape([right, back, up], [right, rear, up], [right, rear, roof], [right, back, roof])} className={side} />
      <path d={shape([along, back, roof], [right, back, roof], [right, rear, roof], [along, rear, roof])} className={top} />
    </>
  )
}

const Tree = ({ along, back, up = 0, size = 1 }) => {
  const [x, y] = point(along, back, up).split(' ').map(Number)
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} className="fill-leaf-dark">
      <path d="M-.6 0h1.2v-6h-1.2Z" className="fill-brick" />
      <circle cy="-9" r="5" />
      <circle cx="-3.5" cy="-6.5" r="3.2" />
      <circle cx="3.6" cy="-6.8" r="3.4" />
    </g>
  )
}

// One of our buildings on its own plot. Every floor is as large as the flat in it.
function Neighbour({ project }) {
  const plot = sideOf(project.plot_size_katha)
  const wide = Math.min(plot, Math.sqrt(project.flat_size_sqft))
  const start = -plot + (plot - wide) / 2
  const back = (plot - wide) / 2
  const levels = Array.from({ length: project.floors + 1 }, (_, level) => level)
  const roof = levels.length * floorHeight
  const box = { along: start, back, wide, deep: wide }
  return (
    <g>
      <path
        d={shape([-plot, 0], [0, 0], [0, plot], [-plot, plot])}
        className="fill-white/35 stroke-night"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      {levels.map((level) => {
        const up = level * floorHeight
        const [low, high] = [up + 2.5, up + 7.5]
        const glass = level === 0 ? 'fill-night/60' : 'fill-lamp'
        return (
          <g key={level}>
            <Box {...box} up={up} high={floorHeight - 1} front="fill-indigo" side="fill-indigo-dark" top="fill-mist" />
            <Box {...box} up={up + floorHeight - 1} high={1} front="fill-white" side="fill-mist" top="fill-white" />
            {[0.08, 0.4, 0.7].map((part) => {
              const [from, to] = [start + wide * part, start + wide * (part + 0.22)]
              return <path key={part} d={shape([from, back, low], [to, back, low], [to, back, high], [from, back, high])} className={glass} />
            })}
            {[0.12, 0.56].map((part) => {
              const [from, to] = [back + wide * part, back + wide * (part + 0.3)]
              const right = start + wide
              return (
                <path
                  key={part}
                  d={shape([right, from, low], [right, to, low], [right, to, high], [right, from, high])}
                  className={level === 0 ? 'fill-night/60' : 'fill-lamp/70'}
                />
              )
            })}
          </g>
        )
      })}
      <Tree along={start + wide * 0.3} back={back + wide * 0.7} up={roof} size={0.9} />
      <Tree along={start + wide * 0.62} back={back + wide * 0.45} up={roof} size={0.75} />
    </g>
  )
}

// The visitor's plot next to one of our buildings, both to the same scale.
export function PlotDrawing({ katha, neighbour, label }) {
  const side = sideOf(katha)
  const [left, right] = [gapToPlot, gapToPlot + side]
  const steps = Array.from({ length: Math.ceil(side / 10) - 1 }, (_, index) => (index + 1) * 10)
  const { from, to, width } = road
  const plot = { along: left, back: 0, up: 0, wide: side, deep: side, high: 2 }
  const [x, y] = point(left + side / 2, side / 2, 2).split(' ').map(Number)
  return (
    <svg viewBox="-95 -138 272 220" role="img" aria-label={label} className="h-auto w-full">
      <path d={shape([from, -width - 6], [to, -width - 6], [to, -6], [from, -6])} className="fill-night" />
      <path d={line([from, -width / 2 - 6], [to, -width / 2 - 6])} className="stroke-white/70" strokeWidth="1" strokeDasharray="6 5" />
      <Box {...plot} front="fill-mist" side="fill-mist" top="fill-white" />
      <path
        d={steps.map((step) => line([left + step, 0, 2], [left + step, side, 2]) + line([left, step, 2], [right, step, 2])).join('')}
        className="stroke-mist"
        strokeWidth="0.6"
      />
      {[[left, 0], [right, 0], [left, side], [right, side]].map(([along, back]) => (
        <path key={`${along} ${back}`} d={line([along, back, 2], [along, back, 9])} className="stroke-brick" strokeWidth="1.6" />
      ))}
      {neighbour && <Neighbour project={neighbour} />}
      {/* A car, for a feeling of the size. */}
      <Box along={36} back={-26} up={1} wide={15} deep={6} high={3} front="fill-white" side="fill-mist" top="fill-white" />
      <Box along={39} back={-25} up={4} wide={8} deep={4.5} high={2} front="fill-indigo" side="fill-indigo-dark" top="fill-white" />
      <text x={x} y={y + 2.5} textAnchor="middle" className="fill-night text-[8px] font-semibold">
        Your plot
      </text>
    </svg>
  )
}
