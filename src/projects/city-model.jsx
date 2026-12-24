import { useRef, useState } from 'react'
import { Icon } from '../components/icon.jsx'
import { officePoint } from '../components/map-points.js'
import { countAvailable } from '../config/project-status.js'
import { mapHeight, mapWidth, metroStations } from '../config/uttara-map.js'
import { isFree, middleOf, onMap, shortestWay, startTurn, turnFor } from './camera.js'
import { ModelBuilding } from './model-building.jsx'
import { modelHeight } from './model-size.js'

const glide = 'transition-transform duration-1000 ease-settle'

// A sign that keeps facing the visitor while the model turns, `up` above the ground.
function Sign({ up, camera: { turn, tilt, zoom }, moves, children }) {
  return (
    <div
      className={`absolute top-0 left-0 w-max origin-top-left ${moves}`}
      style={{
        transform: `translateZ(${up}px) rotateZ(${-turn}deg) rotateX(${-tilt}deg) scale(calc(1 / var(--size) / ${zoom})) translate(-50%, -100%)`,
      }}
    >
      {children}
    </div>
  )
}

const Spot = ({ at: [left, top], children }) => (
  <div className="absolute transform-3d" style={{ left, top }}>
    {children}
  </div>
)

const turnButton =
  'grid size-12 cursor-pointer place-items-center rounded-sm border border-white/30 bg-night/85 transition-colors hover:border-white hover:bg-night'

// Uttara as a model on a table. Visitors turn it, and fly to a building by picking it.
export function CityModel({ projects, slug, onPick }) {
  const [turn, setTurn] = useState(startTurn)
  const [isHeld, setIsHeld] = useState(false)
  const hold = useRef(null)
  const picked = projects.find((project) => project.slug === slug)
  const office = onMap(officePoint)
  const buildings = projects.map(({ address, floors }) => ({ at: onMap(address), height: modelHeight(floors) }))
  const [x, y] = picked ? onMap(picked.address) : middleOf([office, ...buildings.map(({ at }) => at)])
  // Close to a building, but never so close that a tall one leaves the picture.
  const camera = { turn, tilt: picked ? 64 : 56, zoom: picked ? Math.min(1.75, 330 / modelHeight(picked.floors)) : 1 }
  const moves = isHeld ? '' : glide

  // Flies to a building, or back to the whole map.
  function pick(project) {
    const others = projects.filter((other) => other !== project)
    const at = ({ address }) => onMap(address)
    setTurn(project ? turnFor(at(project), others.map(at), turn) : shortestWay(turn, startTurn))
    onPick(project?.slug ?? null)
  }

  function start(event) {
    if (event.button === 0) hold.current = { x: event.clientX, turn, isDrag: false }
  }
  function move(event) {
    const { current } = hold
    if (!current) return
    const way = event.clientX - current.x
    if (!current.isDrag && Math.abs(way) < 6) return
    if (!current.isDrag) event.currentTarget.setPointerCapture(event.pointerId)
    current.isDrag = true
    setIsHeld(true)
    setTurn(current.turn + way * 0.35)
  }
  // A short tap picks the building under it.
  function end(event) {
    const building = event.target.closest('[data-slug]')
    if (hold.current && !hold.current.isDrag && building && !event.target.closest('button')) {
      pick(projects.find((project) => project.slug === building.dataset.slug))
    }
    hold.current = null
    setIsHeld(false)
  }
  function cancel() {
    hold.current = null
    setIsHeld(false)
  }

  return (
    <div
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={cancel}
      className="absolute inset-0 cursor-grab touch-pan-y overflow-hidden select-none perspective-[2600px] active:cursor-grabbing [--size:0.47] sm:[--size:0.75] lg:[--size:0.58] xl:[--size:0.85] 2xl:[--size:1.1]"
    >
      <div
        className={`absolute top-[58%] left-[59%] origin-top-left animate-tip-back transform-3d lg:left-[79%] xl:left-[75%] 2xl:left-[73%] ${moves}`}
        style={{
          width: mapWidth,
          height: mapHeight,
          transform: `scale(calc(var(--size) * ${camera.zoom})) rotateX(${camera.tilt}deg) rotateZ(${turn}deg) translate(${-x}px, ${-y}px)`,
        }}
      >
        <img
          src="/images/uttara-map-night.svg"
          alt="Map of Uttara, Dhaka, with our buildings standing on it"
          width={mapWidth}
          height={mapHeight}
          draggable={false}
          className="absolute inset-0 max-w-none mask-[radial-gradient(closest-side,#000_60%,transparent)]"
        />
        {metroStations.map((station) => (
          <Spot key={station.name} at={onMap(station)}>
            <span className="absolute size-4 -translate-1/2 rounded-full border-4 border-lamp bg-night" />
            <Sign up={24} camera={camera} moves={moves}>
              <span
                className={`hidden rounded-sm bg-night/80 px-2 pt-1 pb-0.5 text-base leading-none text-lamp transition-opacity duration-300 sm:block ${isFree(onMap(station), buildings, camera) ? '' : 'opacity-0'}`}
              >
                {station.name} metro
              </span>
            </Sign>
          </Spot>
        ))}
        <Spot at={office}>
          <Sign up={2} camera={camera} moves={moves}>
            <span className={`flex flex-col items-center transition-opacity duration-300 ${picked ? 'opacity-0' : ''}`}>
              <span className="rounded-sm bg-lamp px-2.5 pt-1.5 pb-1 leading-none font-semibold text-night">Our office</span>
              <span className="h-6 w-0.5 bg-lamp" />
            </span>
          </Sign>
        </Spot>
        {projects.map((project) => (
          <Spot key={project.slug} at={onMap(project.address)}>
            <ModelBuilding
              project={project}
              isPicked={project.slug === slug}
              sign={(up) => (
                <Sign up={up} camera={camera} moves={moves}>
                  <button
                    type="button"
                    aria-pressed={project.slug === slug}
                    onClick={() => pick(project)}
                    className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-sm bg-white px-3.5 pt-0.5 text-lg leading-none font-semibold text-night transition-colors hover:bg-lamp aria-pressed:bg-leaf"
                  >
                    {project.name.replace('Indigo ', '')}
                    {project.flats.length > 0 && (
                      <span className="hidden font-medium font-stretch-75% sm:inline lg:hidden xl:inline">{countAvailable(project.flats)} available</span>
                    )}
                  </button>
                </Sign>
              )}
            />
          </Spot>
        ))}
      </div>

      <div className="absolute right-5 bottom-5 flex gap-2 lg:right-12 lg:bottom-10">
        {picked && (
          <button
            type="button"
            onClick={() => pick(null)}
            className={`${turnButton} w-auto px-4 font-semibold`}
          >
            Show all
          </button>
        )}
        <button type="button" aria-label="Turn the model left" onClick={() => setTurn(turn + 45)} className={turnButton}>
          <Icon name="turnLeft" />
        </button>
        <button type="button" aria-label="Turn the model right" onClick={() => setTurn(turn - 45)} className={turnButton}>
          <Icon name="turnRight" />
        </button>
      </div>
    </div>
  )
}
