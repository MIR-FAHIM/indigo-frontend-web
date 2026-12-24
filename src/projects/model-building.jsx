import { floorHeight, frameHeight, modelHeight, side } from './model-size.js'

// How much shadow falls on each wall, going round from the front.
const walls = [0, 0.3, 0.5, 0.18]

const statusColours = { available: 'bg-leaf', booked: 'bg-brick', sold: 'bg-indigo' }
const windows = {
  dark: 'bg-[repeating-linear-gradient(90deg,transparent_0_7px,rgb(21_27_69/0.62)_7px_19px)]',
  lit: 'bg-[repeating-linear-gradient(90deg,transparent_0_7px,var(--color-lamp)_7px_19px)]',
}

function Wall({ project, turn, shadow }) {
  const { floors, flats, status } = project
  const isPlan = status === 'planned'
  const topDown = Array.from({ length: floors }, (_, index) => floors - index)
  const colourOf = (floor) => {
    if (isPlan) return 'border-white/60 bg-white/8'
    if (status === 'handed_over') return 'border-night/40 bg-indigo'
    const flat = flats.find((item) => item.floor === floor)
    return `border-night/50 ${statusColours[flat?.status] ?? 'bg-mist'}`
  }
  return (
    <div
      className="absolute flex origin-bottom flex-col backface-hidden"
      style={{
        left: -side / 2,
        top: -modelHeight(floors),
        width: side,
        height: modelHeight(floors),
        transform: `rotateZ(${turn}deg) translateY(${side / 2}px) rotateX(-90deg)`,
      }}
    >
      <div
        className={`border-3 border-b-0 ${isPlan ? 'border-dashed border-white/60' : 'border-white'}`}
        style={{ height: frameHeight }}
      />
      {topDown.map((floor) => (
        <div key={floor} className={`border-b-2 ${colourOf(floor)}`} style={{ height: floorHeight }}>
          {!isPlan && <div className={`mt-[4px] h-[8px] ${status === 'handed_over' ? windows.lit : windows.dark}`} />}
        </div>
      ))}
      <div className={isPlan ? 'border-x border-white/60' : 'bg-mist'} style={{ height: floorHeight }} />
      {!isPlan && <div className="absolute inset-0 bg-night" style={{ opacity: shadow, top: frameHeight }} />}
    </div>
  )
}

// A building of the 3D model, drawn far larger than the map. It stands at the point where it is placed. `isPicked` puts light under it. `sign(up)` draws the
// building's name above its roof.
export function ModelBuilding({ project, isPicked, sign }) {
  const roof = (project.floors + 1) * floorHeight
  const plate = { left: -side / 2, top: -side / 2, width: side, height: side }
  return (
    <div className="absolute cursor-pointer transform-3d" data-slug={project.slug}>
      <div
        className={`absolute rounded-full bg-leaf/50 blur-xl transition-opacity duration-500 ${isPicked ? '' : 'opacity-0'}`}
        style={{ left: -side * 1.1, top: -side * 1.1, width: side * 2.2, height: side * 2.2, transform: 'translateZ(1px)' }}
      />
      <div className="animate-stand-up transform-3d">
        {walls.map((shadow, index) => (
          <Wall key={index} project={project} turn={index * -90} shadow={shadow} />
        ))}
        <div
          className={`absolute border-4 ${project.status === 'planned' ? 'border-white/60' : 'border-mist bg-leaf-dark'}`}
          style={{ ...plate, transform: `translateZ(${roof}px)` }}
        />
      </div>
      {sign(modelHeight(project.floors) + 14)}
    </div>
  )
}
