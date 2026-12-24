import { useState } from 'react'
import { AddressPlate } from '../components/address-plate.jsx'
import { ButtonLink } from '../components/button.jsx'
import { FlatStatusKey } from '../components/floor-stack.jsx'
import { JumpLinks } from '../components/jump-links.jsx'
import { SampleTag } from '../components/notes.jsx'
import { Picture } from '../components/picture.jsx'
import { countAvailable, statusLabel } from '../config/project-status.js'
import { CityModel } from './city-model.jsx'

function PickedBuilding({ project }) {
  const { name, slug, status, flats, cover_image: cover, address } = project
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-x-5 sm:grid-cols-[8.5rem_1fr]">
      {cover ? (
        <Picture image={cover} sizes="9rem" className="aspect-3/4 w-full bg-indigo" />
      ) : (
        <span className="aspect-3/4 w-full bg-indigo" />
      )}
      <div className="self-center">
        <h2 className="text-2xl leading-tight font-semibold">{name}</h2>
        <p className="mt-1 text-mist">
          {flats.length > 0 ? `${countAvailable(flats)} of ${flats.length} homes available` : statusLabel(status)}
        </p>
        {project.sample_fields.includes('flats') && (
          <p className="mt-1.5">
            <SampleTag tone="night">Sample availability</SampleTag>
          </p>
        )}
        <AddressPlate address={address} tone="night" className="mt-3" />
      </div>
      <div className="col-span-2 mt-5 flex flex-wrap gap-3">
        <ButtonLink to={`/projects/${slug}`} look="leaf">
          See this building
        </ButtonLink>
        {status === 'ongoing' && (
          <ButtonLink
            to={`/contact?${new URLSearchParams({ topic: 'visit', building: name })}#write`}
            look="night"
            className="bg-night/40"
          >
            Plan a visit
          </ButtonLink>
        )}
      </div>
    </div>
  )
}

function Overview({ projects }) {
  const flats = projects.flatMap((project) => project.flats)
  return (
    <div>
      {flats.length > 0 && (
        <p className="text-2xl leading-tight font-semibold">
          {countAvailable(flats)} of {flats.length} homes are available
        </p>
      )}
      <p className="mt-2 text-mist">
        {projects.length > 0 ? 'Turn the model, or tap a building to fly to it.' : 'Turn the model to look around.'}
      </p>
      {flats.length > 0 && <FlatStatusKey tone="night" className="mt-4" />}
      {projects.some(({ sample_fields: samples }) => samples.includes('flats')) && (
        <SampleTag tone="night" className="mt-4">
          Sample availability
        </SampleTag>
      )}
    </div>
  )
}

// Every building with an address, standing on a model of Uttara.
export function ProjectsOpening({ projects, links }) {
  const [slug, setSlug] = useState(null)
  const placed = projects.filter(({ address }) => address)
  const picked = placed.find((project) => project.slug === slug)

  return (
    <header className="on-night relative overflow-hidden bg-night text-white">
      <div className="wrap flex flex-col pt-12 lg:h-[clamp(38rem,calc(100svh-5rem),54rem)] lg:pt-16 lg:pb-12">
        <div className="relative z-2 lg:max-w-md">
          <h1 className="display text-5xl sm:text-6xl">Our buildings in Uttara</h1>
          <div className="mt-6">
            <JumpLinks links={links} tone="night" />
          </div>
        </div>
        <div className="relative -mx-[clamp(1.25rem,4vw,3rem)] mt-4 h-[25rem] sm:h-[34rem] lg:absolute lg:inset-0 lg:m-0 lg:h-auto">
          <CityModel projects={placed} slug={slug} onPick={setSlug} />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-linear-to-b from-night to-transparent lg:hidden" />
        </div>
        {/* Night behind the words, so that they stay easy to read. */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-1 hidden w-full bg-[linear-gradient(to_right,var(--color-night)_calc(var(--words)+27rem),transparent_calc(var(--words)+33rem))] [--words:max(3rem,50%-38rem)] lg:block" />
        <div className="relative z-2 border-t border-white/20 pt-6 pb-12 lg:mt-auto lg:max-w-md lg:pb-0">
          <div aria-live="polite" className="lg:min-h-44">
            {picked ? <PickedBuilding key={slug} project={picked} /> : <Overview projects={placed} />}
          </div>
          <p className="mt-5 text-base leading-snug text-mist">
            {placed.length > 0 && 'A simple model. The buildings are drawn larger than the map. '}
            {placed.some(({ address }) => !address.precise) && 'They stand in their sector, not on the exact plot. '}
            Map data ©{' '}
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
              className="inline-block py-1 underline underline-offset-2 hover:text-white"
            >
              OpenStreetMap
            </a>
          </p>
        </div>
      </div>
    </header>
  )
}
