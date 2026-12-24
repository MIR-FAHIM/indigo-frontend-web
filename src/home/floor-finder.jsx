import { useState } from 'react'
import { Link } from 'react-router'
import { AddressPlate } from '../components/address-plate.jsx'
import { FlatPanel, FloorPicture } from '../components/floor-picker.jsx'
import { FloorStack } from '../components/floor-stack.jsx'
import { Icon } from '../components/icon.jsx'
import { startingFloor } from '../components/nearest-flat.js'
import { SampleTag } from '../components/notes.jsx'
import { countAvailable } from '../config/project-status.js'

function BuildingTabs({ projects, current, onPick }) {
  return (
    <fieldset className="grid grid-cols-3 gap-2">
      <legend className="sr-only">Choose a building</legend>
      {projects.map((project) => {
        const { slug, name, flats } = project
        return (
          <button
            key={slug}
            type="button"
            aria-pressed={slug === current.slug}
            onClick={() => onPick(project)}
            className="flex flex-col gap-3 rounded-sm border border-white/25 p-3 text-left transition-colors hover:border-white/70 aria-pressed:border-leaf aria-pressed:bg-white/8 sm:flex-row sm:items-end sm:p-4"
          >
            <FloorStack flats={flats} onNight className="h-16 w-7 shrink-0" />
            <span className="leading-tight">
              <span className="block font-semibold">{name.replace('Indigo ', '')}</span>
              <span className="block text-base text-mist">
                {countAvailable(flats)} of {flats.length} left
              </span>
            </span>
          </button>
        )
      })}
    </fieldset>
  )
}

export function FloorFinder({ projects }) {
  const [picked, setPicked] = useState({ slug: projects[0].slug, floor: startingFloor(projects[0]) })

  const project = projects.find((item) => item.slug === picked.slug) ?? projects[0]
  const allFlats = projects.flatMap((item) => item.flats)
  const pick = (next, floor = startingFloor(next)) => setPicked({ slug: next.slug, floor })

  return (
    <section id="floors" className="on-night bg-night text-white">
      <div className="wrap grid gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <h2 className="display text-5xl lg:text-6xl">Pick your floor</h2>
          <p className="mt-4 max-w-xl text-xl leading-normal text-mist">
            {countAvailable(allFlats)} of {allFlats.length} flats are available in our {projects.length} buildings.
            Choose a building, then tap a floor in the picture.
          </p>
          {projects.some((item) => item.sample_fields.includes('flats')) && (
            <SampleTag tone="night" className="mt-4">
              Sample availability
            </SampleTag>
          )}
          <div className="mt-8">
            <BuildingTabs projects={projects} current={project} onPick={(next) => pick(next)} />
          </div>
        </div>

        <div className="-mx-5 sm:mx-0 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <FloorPicture project={project} floor={picked.floor} onPick={pick} />
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <FlatPanel project={project} floor={picked.floor} onPick={pick} projects={projects}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <AddressPlate address={project.address} tone="night" />
              <Link
                to={`/projects/${project.slug}`}
                className="inline-flex min-h-11 items-center gap-2.5 font-semibold underline-offset-4 hover:underline"
              >
                See all of {project.name}
                <Icon name="arrow" className="-mt-1 size-5 text-leaf" />
              </Link>
            </div>
          </FlatPanel>
        </div>
      </div>
    </section>
  )
}
