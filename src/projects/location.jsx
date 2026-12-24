import { AddressPlate } from '../components/address-plate.jsx'
import { ButtonLink } from '../components/button.jsx'
import { officePoint, projectPoint } from '../components/map-points.js'
import { UttaraMap } from '../components/uttara-map.jsx'
import { whatsappLink } from '../config/site.js'
import { SectionTitle } from './section-title.jsx'

export function Location({ project }) {
  const { name, slug, address } = project
  const points = [officePoint, projectPoint(project)]
  return (
    <section className="bg-sky">
      <div className="wrap grid gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <SectionTitle>Where it is</SectionTitle>
          <AddressPlate address={address} className="mt-7" />
          <p className="mt-3 text-lg">
            {address.area}, {address.city}
          </p>
          {address.precise ? (
            <ButtonLink
              href={`https://www.google.com/maps/search/?api=1&query=${address.lat},${address.lng}`}
              className="mt-7"
            >
              Open in Google Maps
            </ButtonLink>
          ) : (
            <>
              <p className="mt-5 max-w-md text-muted">
                The pin shows the middle of Sector {address.sector}. Ask us for the exact spot before you visit.
              </p>
              <ButtonLink
                href={whatsappLink(`Hello, I would like to visit ${name}. Please send me the location.`)}
                icon="chat"
                className="mt-6"
              >
                Ask for the location
              </ButtonLink>
            </>
          )}
        </div>
        <div className="-mx-5 sm:mx-0 lg:col-span-7">
          <UttaraMap points={points} activeId={slug} />
        </div>
      </div>
    </section>
  )
}
