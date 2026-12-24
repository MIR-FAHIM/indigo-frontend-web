import { Link } from 'react-router'
import { flatStatuses } from '../config/project-status.js'
import { whatsappLink } from '../config/site.js'
import { BuildingPicture } from './building-picture.jsx'
import { ButtonLink } from './button.jsx'
import { FlatStatusKey } from './floor-stack.jsx'
import { Icon } from './icon.jsx'
import { nextBest } from './nearest-flat.js'

function homes(count) {
  return `${count} ${count === 1 ? 'home' : 'homes'}`
}

function LiftButton({ icon, label, disabled, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-sm border border-white/30 transition-colors enabled:hover:border-white enabled:hover:bg-white/10 disabled:opacity-35"
    >
      <Icon name={icon} />
    </button>
  )
}

function FlatActions({ projects, project, flat, onPick }) {
  const { name, address } = project
  const place = `${flat.name} of ${name} (Sector ${address.sector}, Road ${address.road}, Plot ${address.plot})`
  const next = nextBest(projects, project, flat.floor)

  if (flat.status === 'available') {
    return (
      <ButtonLink
        href={whatsappLink(`Hello, I am interested in ${place}. Is it still available?`)}
        look="leaf"
        icon="chat"
      >
        Ask about {flat.name}
      </ButtonLink>
    )
  }
  return (
    <>
      {next ? (
        <button
          type="button"
          onClick={() => onPick(next.project, next.flat.floor)}
          className="inline-flex min-h-12 items-center rounded-sm bg-leaf px-5 pt-0.5 font-semibold text-night transition-colors hover:bg-[#abd016]"
        >
          Show {next.flat.name}
          {next.project !== project && ` in ${next.project.name}`}, which is available
        </button>
      ) : (
        <ButtonLink
          href={whatsappLink(`Hello, ${name} has no free flats. What else do you have?`)}
          look="leaf"
          icon="chat"
        >
          Ask what else we have
        </ButtonLink>
      )}
      {flat.status === 'booked' && (
        <ButtonLink
          href={whatsappLink(`Hello, please tell me if ${place} becomes available.`)}
          look="night"
          icon="chat"
        >
          Tell me if it frees up
        </ButtonLink>
      )}
    </>
  )
}

function FlatStatus({ status }) {
  const { label, swatch } = flatStatuses[status]
  return (
    <span className="flex items-center gap-2 text-lg font-semibold">
      <span className={`-mt-1 size-3.5 ring-1 ring-white/50 ${swatch}`} aria-hidden="true" />
      {label}
    </span>
  )
}

// The picture with a button on every floor. On small screens the picked floor
// is named inside the picture, because the details sit below the fold.
export function FloorPicture({ project, floor, onPick }) {
  const flat = project.flats.find((item) => item.floor === floor)
  const { label, swatch } = flatStatuses[flat.status]
  return (
    <div>
      <div className="relative aspect-[3/4] overflow-hidden sm:aspect-auto">
        <BuildingPicture project={project} floor={floor} onPick={(next) => onPick(project, next)} />
        <Link
          to="#flat"
          className="absolute inset-x-3 bottom-3 flex min-h-14 items-center gap-3 rounded-sm bg-night/90 px-4 lg:hidden"
        >
          <span className={`size-3.5 ring-1 ring-white/50 ${swatch}`} aria-hidden="true" />
          <span className="pt-1 text-lg font-semibold">
            {flat.name}, {label.toLowerCase()}
          </span>
          <span className="ml-auto flex items-center gap-1.5 font-medium text-mist">
            <span className="pt-1">Details</span>
            <Icon name="down" />
          </span>
        </Link>
      </div>
      <FlatStatusKey tone="night" className="mt-4 px-5 sm:px-0" />
    </div>
  )
}

// Everything about the picked flat. `projects` are the buildings it may suggest.
export function FlatPanel({ project, floor, onPick, projects = [project], children }) {
  const { flats } = project
  const flat = flats.find((item) => item.floor === floor)
  const above = flats.length - flat.floor
  const below = flat.floor - 1
  const facts = [
    ['Flat size', `${flat.size_sqft.toLocaleString('en')} sq ft`],
    ['Bedrooms', project.bedrooms],
    ['Bathrooms', project.bathrooms],
    ['Balconies', project.balconies],
    ['Facing', project.facing],
  ]

  return (
    <div id="flat">
      <div className="flex items-start justify-between gap-6 border-t border-white/25 pt-7">
        <div aria-live="polite">
          <p className="text-mist">{project.name}</p>
          <h3 className="display mt-1 mb-3 text-5xl">{flat.name}</h3>
          <FlatStatus status={flat.status} />
        </div>
        <div className="flex shrink-0 flex-col gap-2">
          <LiftButton icon="up" label="One floor up" disabled={above === 0} onClick={() => onPick(project, floor + 1)} />
          <LiftButton
            icon="down"
            label="One floor down"
            disabled={below === 0}
            onClick={() => onPick(project, floor - 1)}
          />
        </div>
      </div>

      <p className="mt-6 text-lg">
        {above === 0
          ? `The highest home in the building, just under the roof garden, with ${homes(below)} below you.`
          : `${homes(above)} above you, ${below === 0 ? 'and only the parking floor below' : `${below} below`}. No one else on your floor.`}
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
        {facts.map(([name, value]) => (
          <div key={name}>
            <dt className="text-base text-mist">{name}</dt>
            <dd className="text-xl font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap gap-3">
        <FlatActions projects={projects} project={project} flat={flat} onPick={onPick} />
      </div>
      {children}
    </div>
  )
}
