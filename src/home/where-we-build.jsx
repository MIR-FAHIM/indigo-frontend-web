import { useState } from 'react'
import { Link } from 'react-router'
import { AddressPlate } from '../components/address-plate.jsx'
import { ButtonLink } from '../components/button.jsx'
import { officePoint, projectPoint } from '../components/map-points.js'
import { UttaraMap } from '../components/uttara-map.jsx'
import { site } from '../config/site.js'

export function WhereWeBuild({ projects }) {
  const [activeId, setActiveId] = useState(null)
  const points = [officePoint, ...projects.map(projectPoint)]
  const highlight = (id) => ({
    onPointerEnter: () => setActiveId(id),
    onPointerLeave: () => setActiveId(null),
    onFocus: () => setActiveId(id),
    onBlur: () => setActiveId(null),
  })

  return (
    <section className="bg-sky">
      <div className="wrap grid gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-y-8 lg:py-28">
        <h2 className="display text-4xl text-indigo lg:col-span-5 lg:text-5xl">All in Uttara, close to the metro line</h2>
        <div className="lg:col-span-5 lg:col-start-1">
          <ul className="divide-y divide-line border-y border-line">
            {projects.map(({ slug, name, address, facing, flat_size_sqft: size }) => (
              <li
                key={slug}
                {...highlight(slug)}
                className="relative flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-4"
              >
                <div>
                  <h3 className="text-xl leading-tight font-semibold">
                    <Link
                      to={`/projects/${slug}`}
                      className="underline-offset-4 after:absolute after:inset-0 hover:text-indigo hover:underline"
                    >
                      {name}
                    </Link>
                  </h3>
                  <p className="text-muted">
                    {size.toLocaleString('en')} sq ft flats, facing {facing.toLowerCase()}
                  </p>
                </div>
                <AddressPlate address={address} />
              </li>
            ))}
            <li {...highlight(officePoint.id)} className="py-4">
              <h3 className="text-xl leading-tight font-semibold">Our office</h3>
              <p className="text-muted">{site.address.lines.join(', ')}</p>
              <a
                href={site.address.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block py-1 font-semibold text-indigo underline-offset-4 hover:underline"
              >
                Get directions
              </a>
            </li>
          </ul>
          <ButtonLink to="/projects" className="mt-8">
            See all projects
          </ButtonLink>
        </div>
        <div className="-mx-5 row-start-2 sm:mx-0 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          <UttaraMap points={points} activeId={activeId} />
          {projects.some(({ address }) => !address.precise) && (
            <p className="mt-1 px-5 text-base text-muted sm:px-0">
              Building pins show the sector. Ask us for the exact spot before you visit.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
