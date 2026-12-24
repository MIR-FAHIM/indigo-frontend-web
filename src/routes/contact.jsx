import { latest } from '../api/client.js'
import { getRealProjects } from '../api/projects.js'
import { ButtonLink } from '../components/button.jsx'
import { officePoint, projectPoint } from '../components/map-points.js'
import { OfficeStatus } from '../components/office-status.jsx'
import { PageHeader } from '../components/page-header.jsx'
import { UttaraMap } from '../components/uttara-map.jsx'
import { contactTopics } from '../config/contact-options.js'
import { companyFacts, pageMeta } from '../config/meta.js'
import { site } from '../config/site.js'
import { ContactForm } from '../forms/contact-form.jsx'

export const meta = () => [
  ...pageMeta({
    title: 'Contact',
    description: `Visit ${site.name} at ${site.address.lines.join(', ')}, or call ${site.phones[0].display}.`,
    path: '/contact',
  }),
  companyFacts,
]

async function load() {
  const projects = await getRealProjects()
  const placed = projects.filter(({ address }) => address)
  return {
    buildings: projects.filter(({ status }) => status !== 'handed_over').map(({ name }) => name),
    points: placed.map(projectPoint),
    hasRoughPins: placed.some(({ address }) => !address.precise),
    start: {},
  }
}
export const loader = () => load()

// Home links here with a visit planned, as in /contact?topic=visit&building=Indigo+Delera&day=2026-12-31.
export async function clientLoader({ request, serverLoader }) {
  const asked = new URL(request.url).searchParams
  const data = await latest(load, serverLoader)
  const day = asked.get('day')
  const start = {
    topic: contactTopics.find(({ key }) => key === asked.get('topic'))?.key,
    building: data.buildings.find((name) => name === asked.get('building')),
    day: /^\d{4}-\d\d-\d\d$/.test(day) && Date.parse(day) > Date.now() - 86_400_000 ? day : undefined,
  }
  return { ...data, start }
}
clientLoader.hydrate = true

const linkStyle = 'inline-block py-1 text-indigo underline-offset-4 hover:underline'

function Detail({ name, children }) {
  return (
    <div className="py-5">
      <dt className="text-muted">{name}</dt>
      <dd className="mt-1 text-xl leading-normal font-semibold">{children}</dd>
    </div>
  )
}

export default function Contact({ loaderData }) {
  const { buildings, points, hasRoughPins, start } = loaderData
  const [phone] = site.phones
  return (
    <>
      <PageHeader title="Come and see us in Uttara">
        <p>Call us, visit the office, or write to us here. Your message goes to our WhatsApp.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={`tel:${phone.number}`} icon="phone">
            Call {phone.display}
          </ButtonLink>
          <ButtonLink href={site.address.mapUrl} look="outline">
            Get directions
          </ButtonLink>
        </div>
      </PageHeader>

      <section id="write" className="wrap grid grid-cols-1 gap-x-16 gap-y-16 py-14 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <h2 className="display text-4xl text-indigo lg:text-5xl">Write to us</h2>
          <div className="mt-8 max-w-2xl">
            <ContactForm buildings={buildings} start={start} />
          </div>
        </div>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <OfficeStatus />
            <dl className="mt-6 divide-y divide-line border-y border-line">
              <Detail name="Phone">
                {site.phones.map(({ number, display }) => (
                  <a key={number} href={`tel:${number}`} className={`${linkStyle} mr-6 whitespace-nowrap`}>
                    {display}
                  </a>
                ))}
              </Detail>
              <Detail name="Email">
                <a href={`mailto:${site.email}`} className={linkStyle}>
                  {site.email}
                </a>
              </Detail>
              <Detail name="Office">
                <address className="not-italic">
                  {site.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </Detail>
              <Detail name="Office hours">{site.hours.text}</Detail>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-sky">
        <div className="wrap grid gap-x-16 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2 className="display text-4xl text-indigo lg:text-5xl">Find the office</h2>
            <p className="mt-5 text-xl leading-normal">{site.address.lines.join(', ')}</p>
            <ButtonLink href={site.address.mapUrl} className="mt-7">
              Open in Google Maps
            </ButtonLink>
          </div>
          <div className="-mx-5 sm:mx-0 lg:col-span-8">
            <UttaraMap points={[officePoint, ...points]} activeId={officePoint.id} />
            {hasRoughPins && (
              <p className="mt-1 px-5 text-base text-muted sm:px-0">
                Building pins show the sector, not the exact plot.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
