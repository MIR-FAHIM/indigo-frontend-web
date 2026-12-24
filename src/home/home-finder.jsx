import { useState } from 'react'
import { Link } from 'react-router'
import { FlatPanel, FloorPicture } from '../components/floor-picker.jsx'
import { Icon } from '../components/icon.jsx'
import { SampleTag } from '../components/notes.jsx'
import { countAvailable } from '../config/project-status.js'
import { sunTimes } from '../config/sun.js'
import { Choices } from '../forms/choices.jsx'
import { HomeBoard } from './home-board.jsx'
import { SunHours } from './sun-hours.jsx'

const any = { key: 'any', label: 'Any' }
const suns = [
  { key: 'morning', label: 'Morning' },
  { key: 'evening', label: 'Evening' },
]
const heights = [
  any,
  { key: 'low', label: 'Floor 1 to 3', test: (floor) => floor <= 3 },
  { key: 'high', label: 'Floor 4 and up', test: (floor) => floor >= 4 },
]

function fitsWish({ sun, height }, project, flat) {
  const { test } = heights.find(({ key }) => key === height)
  return (
    flat.status === 'available' &&
    (sun === any.key || sunTimes(project.facing).includes(sun)) &&
    (!test || test(flat.floor))
  )
}

// Every home that fits, the ones in the building on screen first, and high floors before low ones.
const homesThatFit = (projects, wish, slug) =>
  projects
    .flatMap((project) => project.flats.filter((flat) => fitsWish(wish, project, flat)).map((flat) => ({ project, flat })))
    .sort((a, b) => (b.project.slug === slug) - (a.project.slug === slug) || b.flat.floor - a.flat.floor)

function describe(count, isWish, projects) {
  const all = projects.flatMap(({ flats }) => flats)
  if (!isWish) return `${countAvailable(all)} of our ${all.length} homes are available.`
  if (count === 0) return 'No available home fits. Try another floor or another time of day.'
  return `${count} available ${count === 1 ? 'home fits' : 'homes fit'}.`
}

// `picked` is { slug, floor }. The opening above can change it too.
export function HomeFinder({ projects, picked, onPick }) {
  const [wish, setWish] = useState({ sun: any.key, height: any.key })
  const project = projects.find(({ slug }) => slug === picked.slug) ?? projects[0]
  const fitting = homesThatFit(projects, wish, project.slug)
  const sunChoices = suns.filter(({ key }) => projects.some(({ facing }) => sunTimes(facing).includes(key)))

  // Goes to the best home at once, unless the one on screen fits too.
  function change(part) {
    const next = { ...wish, ...part }
    setWish(next)
    const list = homesThatFit(projects, next, project.slug)
    const isStillGood = list.some((home) => home.project === project && home.flat.floor === picked.floor)
    if (list.length > 0 && !isStillGood) onPick(list[0].project, list[0].flat.floor)
  }

  return (
    <section id="homes" className="on-night border-t border-white/15 bg-night text-white">
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <h2 className="display text-5xl lg:text-6xl">Find your home</h2>
            <p aria-live="polite" className="mt-4 min-h-14 text-xl leading-normal text-mist lg:min-h-0">
              {describe(fitting.length, wish.sun !== any.key || wish.height !== any.key, projects)}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-6 lg:col-span-7 lg:justify-end">
            {sunChoices.length > 1 && (
              <Choices
                name="sun"
                legend="Sun on the front"
                tone="night"
                options={[any, ...sunChoices]}
                value={wish.sun}
                onChange={(sun) => change({ sun })}
              />
            )}
            <Choices
              name="height"
              legend="How high"
              tone="night"
              options={heights}
              value={wish.height}
              onChange={(height) => change({ height })}
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-10 lg:mt-14 lg:grid-cols-12 xl:gap-x-14">
          <div className="lg:col-span-4">
            <HomeBoard
              projects={projects}
              picked={{ slug: project.slug, floor: picked.floor }}
              fits={(option, flat) => fitsWish(wish, option, flat)}
              onPick={onPick}
            />
            {projects.some(({ sample_fields: samples }) => samples.includes('flats')) && (
              <SampleTag tone="night" className="mt-5">
                Sample availability
              </SampleTag>
            )}
          </div>
          <div className="-mx-5 sm:mx-0 lg:col-span-4">
            <FloorPicture project={project} floor={picked.floor} onPick={onPick} />
          </div>
          <div className="lg:col-span-4">
            <FlatPanel project={project} floor={picked.floor} onPick={onPick} projects={projects}>
              <div className="mt-8 border-t border-white/25 pt-5">
                <SunHours facing={project.facing} />
              </div>
              <Link
                to={`/projects/${project.slug}`}
                className="mt-3 inline-flex min-h-11 items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
              >
                See all of {project.name}
                <Icon name="arrow" className="-mt-1 size-5 text-leaf" />
              </Link>
            </FlatPanel>
          </div>
        </div>
      </div>
    </section>
  )
}
