// A building drawn from data, used wherever a project is not a photo yet:
//   look="plan"   a blueprint of an idea; `features` are drawn in leaf green
//   look="day"    under construction; floors above `built` are dashed outlines
//   look="night"  a finished building; `lit` turns the lights on
// `built` counts finished floors. 0 is the ground floor, null an empty plot.
const width = 360
const floorHeight = 42
const groundHeight = 46
const roofHeight = 60
const above = 14
const pier = 9

const paints = {
  day: {
    wall: 'fill-white stroke-line',
    glass: 'fill-indigo/30',
    lamp: 'fill-indigo/30',
    slab: 'fill-indigo',
    rail: 'stroke-indigo/70',
    street: 'stroke-indigo',
  },
  night: {
    wall: 'fill-indigo stroke-indigo',
    glass: 'fill-night/75',
    lamp: 'fill-lamp',
    slab: 'fill-mist',
    rail: 'stroke-mist/80',
    street: 'stroke-mist',
  },
}

const outlines = {
  day: 'fill-transparent stroke-indigo/40',
  night: 'fill-transparent stroke-mist/35',
  plan: 'fill-white/5 stroke-white/65',
}

function floorShapes({ x, y, wide, bedrooms }) {
  const balcony = wide * 0.4
  const start = x + balcony + pier + 7
  const space = x + wide - 7 - start
  const gap = 6
  const each = (space - gap * (bedrooms - 1)) / bedrooms
  return {
    wall: { x, y, width: wide, height: floorHeight },
    door: { x: x + 7, y: y + 9, width: balcony - 9, height: floorHeight - 13 },
    pier: { x: x + balcony, y, width: pier, height: floorHeight },
    windows: Array.from({ length: bedrooms }, (_, index) => ({
      x: start + index * (each + gap),
      y: y + 11,
      width: each,
      height: 19,
    })),
    slab: { x: x - 5, y: y + floorHeight - 4, width: wide + 10, height: 4 },
    rail: { left: x - 4, right: x + balcony - 1, top: y + floorHeight - 16, foot: y + floorHeight - 4 },
  }
}

function PaintedFloor({ shapes, paint, lit, planted }) {
  const { wall, door, windows, slab, rail } = shapes
  const glass = lit ? paint.lamp : paint.glass
  const bars = []
  for (let x = rail.left; x <= rail.right; x += 7) bars.push(`M${x} ${rail.top}V${rail.foot}`)
  return (
    <>
      <rect {...wall} className={paint.wall} />
      <rect {...door} className={glass} />
      {windows.map((window) => (
        <rect key={window.x} {...window} className={glass} />
      ))}
      <rect {...shapes.pier} className="fill-brick" />
      <path d={`M${rail.left} ${rail.top}H${rail.right}${bars.join('')}`} className={`fill-none ${paint.rail}`} />
      {planted && (
        <g className="fill-leaf">
          <circle cx={rail.left + 7} cy={rail.top + 1} r="6" />
          <circle cx={rail.left + 15} cy={rail.top - 2} r="7" />
          <circle cx={rail.left + 24} cy={rail.top + 2} r="5" />
          <path d={`M${rail.left} ${rail.top + 3}h20q-2 15-7 17q-3-2-4-8q-3 9-6 9q-3-4-3-18Z`} />
        </g>
      )}
      <rect {...slab} className={paint.slab} />
    </>
  )
}

function OutlinedFloor({ shapes }) {
  return (
    <>
      <rect {...shapes.wall} />
      <rect {...shapes.door} />
      {shapes.windows.map((window) => (
        <rect key={window.x} {...window} />
      ))}
      <path d={`M${shapes.rail.left} ${shapes.rail.top}H${shapes.rail.right}`} />
    </>
  )
}

function Tree({ x, y, size = 1, className, children }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`} className={className}>
      <path d="M-1.5 0h3v-16h-3Z" />
      <circle cx="0" cy="-26" r="13" />
      <circle cx="-10" cy="-19" r="8" />
      <circle cx="10" cy="-20" r="9" />
      {children}
    </g>
  )
}

// The extras a visitor can add to a planned building.
function Extras({ features, x, wide, roof, ground }) {
  const right = x + wide
  const has = (key) => features.includes(key)
  const bolt = (cx, cy) => `M${cx + 2} ${cy - 8}l-7 9h5l-2 8l7-10h-5Z`
  return (
    <g className="fill-leaf/25 stroke-leaf" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      {has('roof_garden') && (
        <>
          <Tree x={x + 24} y={roof - 9} size={0.85} className="fill-leaf" />
          <Tree x={x + 54} y={roof - 9} size={0.62} className="fill-leaf" />
        </>
      )}
      {has('community_room') && (
        <path d={`M${right - 84} ${roof - 9}v-28h70v28ZM${right - 61} ${roof - 9}v-28M${right - 37} ${roof - 9}v-28`} />
      )}
      {has('solar_panels') &&
        [0, 1, 2].map((index) => (
          <path key={index} d={`M${right - 88 + index * 28} ${roof - 45}l8 -13h17l-8 13ZM${right - 84 + index * 28} ${roof - 51.5}h17`} />
        ))}
      {has('ev_charging') && (
        <>
          <path d={`M${x + 12} ${ground - 9}v-9l9-3l8-9h20l8 10l7 2v9Z`} />
          <circle cx={x + 24} cy={ground - 7} r="5" className="fill-indigo" />
          <circle cx={x + 52} cy={ground - 7} r="5" className="fill-indigo" />
          <path d={bolt(x + 74, ground - 22)} className="fill-leaf" />
        </>
      )}
      {has('prayer_room') && (
        <path d={`M${right - 38} ${ground}v-18q0-9 13-17q13 8 13 17v18ZM${right - 25} ${ground}v-26`} />
      )}
      {has('play_area') && (
        <path
          d={`M${x - 50} ${ground}l8-32l8 32M${x - 42} ${ground - 32}h26M${x - 24} ${ground}l8-32l8 32M${x - 34} ${ground - 32}v19h9v-19`}
          className="fill-none"
        />
      )}
      {has('backup_power') && (
        <>
          <rect x={right + 11} y={ground - 25} width="36" height="25" />
          <path d={bolt(right + 29, ground - 12)} className="fill-leaf" />
        </>
      )}
      {has('rainwater_tank') && (
        <>
          <rect x={x + 8} y={ground + 6} width={wide - 16} height="18" rx="3" />
          <path
            d={`M${x + 16} ${ground + 15}${'q5-5 10 0t10 0'.repeat(Math.floor((wide - 32) / 20))}`}
            className="fill-none"
          />
        </>
      )}
    </g>
  )
}

export function BuildingDrawing({
  floors,
  look = 'day',
  built = floors,
  lit = false,
  bedrooms = 3,
  spread = 1,
  features = [],
  measure,
  label,
  className = '',
}) {
  // Blueprints need room under the street for the tank and the measurement.
  const below = look === 'plan' ? 54 : 2
  const height = above + roofHeight + floors * floorHeight + groundHeight + below
  const wide = 190 * spread
  const x = (width - wide) / 2
  const ground = height - below
  const roof = above + roofHeight
  const paint = paints[look]
  const outline = outlines[look]
  const done = look === 'plan' ? -1 : (built ?? -1)
  const finished = done >= floors
  const stack = Array.from({ length: floors }, (_, index) => ({
    number: index + 1,
    shapes: floorShapes({ x, y: ground - groundHeight - (index + 1) * floorHeight, wide, bedrooms }),
  }))
  const shown = (visible) => `transition-opacity duration-500 ${visible ? '' : 'opacity-0'}`
  const slats = []
  for (let slat = x + wide * 0.34; slat <= x + wide * 0.66; slat += 5) slats.push(`M${slat} ${ground - 33}V${ground - 2}`)

  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className={`max-w-full ${className}`}>
      <g className={outline} strokeDasharray={look === 'plan' ? undefined : '4 3'}>
        {stack.map(({ number, shapes }) => (
          <g key={number} className={shown(number > done)}>
            <OutlinedFloor shapes={shapes} />
          </g>
        ))}
        <path
          d={`M${x} ${roof}v-44h${wide}v44M${x + 6} ${roof}v-38h${wide - 12}v38M${x} ${roof}v-9h${wide}v9`}
          className={shown(!finished)}
        />
        <path
          d={`M${x} ${ground}v-${groundHeight}h${wide}v${groundHeight}M${x + wide * 0.34} ${ground}v-33h${wide * 0.32}v33`}
          className={shown(done < 0)}
        />
      </g>

      {paint && (
        <>
          <g className={shown(done >= 0)}>
            <rect x={x} y={ground - groundHeight} width={wide} height={groundHeight} className={paint.wall} />
            <rect x={x + 8} y={ground - 34} width={wide * 0.24} height="34" className={paint.glass} />
            <rect
              x={x + wide * 0.74}
              y={ground - 34}
              width={wide * 0.16}
              height="34"
              className={lit ? paint.lamp : paint.glass}
            />
            <path d={slats.join('')} className="stroke-brick" strokeWidth="2.6" />
            <rect x={x - 5} y={ground - groundHeight - 4} width={wide + 10} height="4" className={paint.slab} />
          </g>
          {stack.map(({ number, shapes }) => (
            <g
              key={number}
              className={shown(number <= done)}
              style={{ transitionDelay: number <= done ? `${number * 60}ms` : undefined }}
            >
              <PaintedFloor shapes={shapes} paint={paint} lit={lit} planted={finished} />
            </g>
          ))}
          <g className={shown(finished)} style={{ transitionDelay: finished ? `${(floors + 1) * 60}ms` : undefined }}>
            <Tree x={x + 34} y={roof - 6} className="fill-leaf" />
            <Tree x={x + 66} y={roof - 6} size={0.7} className="fill-leaf" />
            <path
              d={`M${x - 5} ${roof}v-52h${wide + 10}v52h-7v-45h-${wide - 4}v45Z`}
              className={paint.slab}
              fillRule="evenodd"
            />
            <rect x={x} y={roof - 10} width={wide} height="10" className="fill-brick" />
          </g>
          <g className={shown(finished)}>
            <Tree x={x - 32} y={ground} size={1.15} className="fill-leaf" />
            <Tree x={x + wide + 34} y={ground} size={0.95} className="fill-leaf" />
          </g>
        </>
      )}

      <path
        d={`M10 ${ground}H${width - 10}`}
        className={paint?.street ?? 'stroke-white'}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {look === 'plan' && <Extras features={features} x={x} wide={wide} roof={roof} ground={ground} />}
      {measure && (
        <g className="fill-white stroke-white/70">
          <path d={`M${x} ${ground + 34}v12M${x + wide} ${ground + 34}v12M${x} ${ground + 40}h${wide / 2 - 42}M${x + wide} ${ground + 40}h-${wide / 2 - 42}`} />
          <text x={width / 2} y={ground + 45} textAnchor="middle" stroke="none" className="text-[14px] font-semibold">
            {measure}
          </text>
        </g>
      )}
    </svg>
  )
}
