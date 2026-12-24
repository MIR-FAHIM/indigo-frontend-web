import { countAvailable, flatStatuses } from '../config/project-status.js'

const looks = {
  fits: 'bg-leaf text-night hover:bg-[#b4db17]',
  available: 'border border-leaf/45 text-leaf/70 hover:border-leaf hover:text-leaf',
  booked: 'bg-brick/50 text-white/75 hover:bg-brick/80',
  sold: 'bg-white/8 text-white/50 hover:bg-white/16',
}

// Every home we build, one square for each, as if the buildings stood side by side. `fits` says
// which free homes are what the visitor is looking for.
export function HomeBoard({ projects, picked, fits, onPick }) {
  return (
    <ul className="flex items-end gap-2.5 sm:gap-4">
      {projects.map((project) => {
        const topDown = [...project.flats].sort((a, b) => b.floor - a.floor)
        const name = project.name.replace('Indigo ', '')
        return (
          <li key={project.slug} className="min-w-0 flex-1">
            <span className="mx-auto mb-1 block h-1 w-full bg-leaf" aria-hidden="true" />
            <ol className="grid gap-1">
              {topDown.map((flat) => {
                const isPicked = project.slug === picked.slug && flat.floor === picked.floor
                const { label } = flatStatuses[flat.status]
                return (
                  <li key={flat.id}>
                    <button
                      type="button"
                      aria-pressed={isPicked}
                      aria-label={`${name}, floor ${flat.floor}, ${label.toLowerCase()}`}
                      onClick={() => onPick(project, flat.floor)}
                      className={`flex h-11 w-full items-center justify-between lg:h-14 gap-1 rounded-sm px-2.5 pt-1 leading-none transition-colors sm:px-3.5 ${looks[fits(project, flat) ? 'fits' : flat.status]} ${isPicked ? 'outline-3 outline-offset-2 outline-white' : ''}`}
                    >
                      <span className="text-xl font-bold">{flat.floor}</span>
                      <span className="text-lg leading-none font-medium font-stretch-75%">{label}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
            <div className="mt-2 border-t-2 border-white/40 pt-3">
              <h3 className="text-lg leading-tight font-semibold sm:text-xl">{name}</h3>
              <p className="text-base leading-snug text-mist">
                {countAvailable(project.flats)} of {project.flats.length} left
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
