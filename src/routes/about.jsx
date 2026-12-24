import { OurStory } from '../about/our-story.jsx'
import { Services } from '../about/services.jsx'
import { Street } from '../about/street.jsx'
import { latest } from '../api/client.js'
import { getRealProjects } from '../api/projects.js'
import { getTeam } from '../api/team.js'
import { ButtonLink } from '../components/button.jsx'
import { Icon } from '../components/icon.jsx'
import { PageHeader } from '../components/page-header.jsx'
import { Picture } from '../components/picture.jsx'
import { pageMeta } from '../config/meta.js'
import { site } from '../config/site.js'

export const meta = () =>
  pageMeta({
    title: 'About',
    description: `${site.legalName} is a real estate developer in Uttara, Dhaka, established in ${site.established}. See what we do and meet the people who run it.`,
    path: '/about',
  })

async function load() {
  const [team, projects] = await Promise.all([getTeam(), getRealProjects()])
  const buildings = projects.filter(({ status }) => status !== 'planned')
  return {
    team,
    projects: buildings.map(({ slug, name, floors, flats, address }) => ({
      slug,
      name,
      floors,
      homes: flats.length || floors, // older buildings may have no list of flats
      address,
    })),
  }
}
export const loader = () => load()
export const clientLoader = ({ serverLoader }) => latest(load, serverLoader)
clientLoader.hydrate = true

export default function About({ loaderData }) {
  const { team, projects } = loaderData
  return (
    <>
      <PageHeader title="The people behind the buildings">
        <p>
          {site.legalName} builds homes in Uttara, Dhaka. Here is who we are, what we do and what we are building.
        </p>
      </PageHeader>
      <OurStory />
      {projects.length > 0 && <Street projects={projects} />}
      {team.length > 0 && (
        <section className="wrap py-16 lg:py-24">
          <h2 className="display text-4xl text-indigo lg:text-6xl">Our directors</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
            {team.map(({ id, name, role, photo }) => (
              <li key={id} className="min-w-0">
                {photo ? (
                  <Picture image={photo} sizes="(min-width: 1024px) 22vw, 45vw" className="aspect-5/6 w-full bg-sky" />
                ) : (
                  <div className="grid aspect-5/6 w-full place-items-center bg-sky text-indigo/40">
                    <Icon name="person" className="size-1/3" />
                  </div>
                )}
                <h3 className="mt-4 text-xl leading-tight font-semibold break-words">{name}</h3>
                <p className="break-words text-muted">{role}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      <Services />
      <section className="bg-leaf text-night">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-7 py-16 lg:py-20">
          <div>
            <h2 className="display text-4xl lg:text-5xl">Come and meet us</h2>
            <p className="mt-3 max-w-xl text-xl leading-normal">{site.address.lines.join(', ')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/contact" look="dark">
              Contact us
            </ButtonLink>
            <ButtonLink href={site.address.mapUrl} look="darkOutline">
              Get directions
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
