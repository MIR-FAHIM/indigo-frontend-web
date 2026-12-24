import { useRef } from 'react'
import { Link } from 'react-router'
import { BuildingDrawing } from '../components/building-drawing.jsx'
import { Icon } from '../components/icon.jsx'
import { SampleTag } from '../components/notes.jsx'
import { useReached } from '../components/use-reached.js'

const marks = { done: 'bg-mist', now: 'bg-leaf', next: 'bg-white/20' }

function currentStage(stages) {
  const now = stages.find(({ status }) => status === 'now')
  if (now) return `Now: ${now.name.toLowerCase()}`
  return stages.every(({ status }) => status === 'done') ? 'Finished' : 'Starting soon'
}

// The buildings we are working on, side by side at the same scale, as high as they are today.
export function Rising({ projects }) {
  const road = useRef(null)
  const isReached = useReached(road)
  const built = projects.reduce((sum, { construction_progress: progress }) => sum + progress.floors_built, 0)
  const floors = projects.reduce((sum, project) => sum + project.floors, 0)

  return (
    <section className="overflow-hidden bg-[linear-gradient(to_top,var(--color-night)_11rem,var(--color-sky)_11rem)]">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-10 pt-16 lg:grid-cols-12 lg:pt-24">
        <div className="flex flex-col items-start lg:col-span-4">
          <h2 className="display text-5xl text-indigo lg:text-6xl">Rising now</h2>
          <p className="mt-5 max-w-md text-xl leading-normal">
            {built} of {floors} floors are up in {projects.length === 1 ? 'one building' : `${projects.length} buildings`}.
            The dashed floors come next.
          </p>
          {projects.some(({ sample_fields: samples }) => samples.includes('construction_progress')) && (
            <SampleTag className="mt-5">Sample progress</SampleTag>
          )}
          {/* On a computer this stands on the road, in line with the names of the buildings. */}
          <Link
            to="/projects"
            className="mt-5 inline-flex min-h-11 items-center gap-2.5 text-lg font-semibold text-indigo underline-offset-4 hover:underline lg:mt-auto lg:mb-[7.6rem] lg:h-11 lg:text-xl lg:text-white"
          >
            See all projects
            <Icon name="arrow" className="-mt-1 size-5 lg:text-leaf" />
          </Link>
        </div>
        <ul
          ref={road}
          className="-mx-5 flex snap-x scroll-px-5 items-end gap-x-6 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:col-span-8 lg:gap-x-8"
        >
          {projects.map(({ slug, name, floors: planned, construction_progress: { floors_built: up, stages } }) => (
            <li key={slug} className="group relative w-[58vw] max-w-80 shrink-0 snap-start sm:w-auto sm:flex-1 sm:shrink">
              <BuildingDrawing
                floors={planned}
                built={isReached ? up : null}
                label={`Drawing of ${name}, ${up} of ${planned} floors built`}
                className="h-auto w-full"
              />
              <div className="h-44 pt-5 text-white">
                <h3 className="truncate text-xl leading-tight font-semibold">
                  <Link
                    to={`/projects/${slug}`}
                    className="group-hover:underline group-hover:underline-offset-4 after:absolute after:inset-0"
                  >
                    {name}
                  </Link>
                </h3>
                <p className="mt-1 text-mist">
                  {up} of {planned} floors up
                </p>
                <div className="mt-3 flex gap-1" aria-hidden="true">
                  {stages.map(({ name: stage, status }) => (
                    <span key={stage} className={`h-1.5 flex-1 rounded-sm ${marks[status]}`} />
                  ))}
                </div>
                <p className="mt-3 truncate font-medium">{currentStage(stages)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
