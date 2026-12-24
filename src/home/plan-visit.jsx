import { useState } from 'react'
import { AddressPlate } from '../components/address-plate.jsx'
import { ButtonLink } from '../components/button.jsx'
import { officePoint, projectPoint } from '../components/map-points.js'
import { OfficeStatus } from '../components/office-status.jsx'
import { useMinuteNow } from '../components/use-minute-now.js'
import { UttaraMap } from '../components/uttara-map.jsx'
import { openDays } from '../config/office-hours.js'
import { site } from '../config/site.js'
import { Choices } from '../forms/choices.jsx'

const formLink = (building, day) => {
  const answers = new URLSearchParams({ topic: 'visit', ...(building && { building }), ...(day && { day }) })
  return `/contact?${answers}#write`
}

// Pick a building on the map and a day; the form on the Contact page opens with both filled in.
export function PlanVisit({ projects }) {
  const placed = projects.filter(({ address }) => address)
  const [slug, setSlug] = useState(placed[0]?.slug ?? officePoint.id)
  const [day, setDay] = useState(null)
  const now = useMinuteNow()
  const days = now === null ? [] : openDays(now, 5)
  const picked = placed.find((project) => project.slug === slug)
  const pickedDay = days.find(({ key }) => key === day)

  return (
    <section className="bg-sky">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <h2 className="display text-5xl text-indigo lg:text-5xl">Come and see it</h2>
          <p className="mt-5 max-w-md text-xl leading-normal">
            All our buildings are in Uttara, close to the metro line.{' '}
            {placed.length > 0 ? 'Pick one, then a day.' : 'Pick a day to come by.'}
          </p>

          {placed.length > 0 && (
            <ul className="mt-8 grid gap-2">
              {placed.map((project) => (
                <li key={project.slug}>
                  <button
                    type="button"
                    aria-pressed={project.slug === slug}
                    onClick={() => setSlug(project.slug)}
                    className="flex w-full cursor-pointer flex-wrap items-center justify-between gap-x-4 gap-y-3 rounded-sm border border-line bg-white/50 px-4 py-3 text-left transition-colors hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-white aria-pressed:shadow-[inset_4px_0_0_var(--color-leaf)]"
                  >
                    <span>
                      <span className="block text-xl leading-tight font-semibold">{project.name}</span>
                      <span className="block text-muted">
                        {project.flat_size_sqft.toLocaleString('en')} sq ft flats, facing {project.facing.toLowerCase()}
                      </span>
                    </span>
                    <AddressPlate address={project.address} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 min-h-42 sm:min-h-24">
            {days.length > 0 && (
              <Choices name="visit-day" legend="Which day?" options={days} value={day} onChange={setDay} />
            )}
          </div>
          <ButtonLink to={formLink(picked?.name, pickedDay?.key)} className="mt-6 w-full sm:w-auto">
            {pickedDay ? `Plan my visit on ${pickedDay.label}` : 'Plan my visit'}
          </ButtonLink>
        </div>

        <div className="lg:col-span-7">
          <div className="-mx-5 sm:mx-0">
            <UttaraMap points={[officePoint, ...placed.map(projectPoint)]} activeId={slug} />
            {placed.some(({ address }) => !address.precise) && (
              <p className="mt-1 px-5 text-base text-muted sm:px-0">
                Building pins show the sector. Ask us for the exact spot before you visit.
              </p>
            )}
          </div>
          <div className="mt-8 flex flex-wrap items-start justify-between gap-x-10 gap-y-4 border-t border-line pt-6">
            <div>
              <h3 className="text-xl leading-tight font-semibold">Our office</h3>
              <p className="mt-1 text-muted">{site.address.lines.join(', ')}</p>
              <a
                href={site.address.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block py-1 font-semibold text-indigo underline-offset-4 hover:underline"
              >
                Get directions
              </a>
            </div>
            <OfficeStatus />
          </div>
        </div>
      </div>
    </section>
  )
}
