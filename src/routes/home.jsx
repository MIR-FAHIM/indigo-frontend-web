import { latest } from '../api/client.js'
import { getProjects } from '../api/projects.js'
import { AddressPlate } from '../components/address-plate.jsx'
import { ButtonLink } from '../components/button.jsx'
import { HeroBuilding } from '../components/hero-building.jsx'
import { companyFacts, pageMeta } from '../config/meta.js'
import { whatsappLink } from '../config/site.js'
import { FloorFinder } from '../home/floor-finder.jsx'
import { LandWanted } from '../home/land-wanted.jsx'
import { WhereWeBuild } from '../home/where-we-build.jsx'
import { WhyUs } from '../home/why-us.jsx'
import { image } from '../site-pictures/image.js'

export const meta = () => [
  ...pageMeta({
    description:
      'Indigo Landmark builds apartments with one home on every floor in Uttara, Dhaka. See our projects and which flats are still available.',
    path: '/',
  }),
  companyFacts,
]

// For a time when no building has flats for sale.
const frontPicture = image('sofiyaa/05', 'A brick and glass apartment building with plants on every floor')

// Home shows buildings with flats for sale; the rest are on the Projects page.
async function load() {
  const projects = await getProjects()
  return {
    projects: projects.filter(
      ({ status, flats, floor_picture }) => status === 'ongoing' && flats.length > 0 && floor_picture,
    ),
  }
}

export const loader = () => load()
export const clientLoader = ({ serverLoader }) => latest(load, serverLoader)
clientLoader.hydrate = true

export default function Home({ loaderData }) {
  const { projects } = loaderData
  const [featured] = projects

  return (
    <>
      <section className="bg-sky">
        <div className="wrap grid items-end gap-y-10 lg:grid-cols-12">
          <div className="pt-12 sm:pt-16 lg:col-span-6 lg:self-center lg:py-16">
            <h1 className="display text-[clamp(2.9rem,7vw,5.6rem)] text-indigo">One home on every floor</h1>
            <p className="mt-6 max-w-lg text-xl leading-normal">
              We build apartment buildings in Uttara, Dhaka, where your flat has the whole floor to itself, with light
              and planted balconies around it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {featured ? (
                <ButtonLink to="#floors">Pick your floor</ButtonLink>
              ) : (
                <ButtonLink to="/projects">See our projects</ButtonLink>
              )}
              <ButtonLink
                href={whatsappLink('Hello, I would like to know more about your flats.')}
                look="outline"
                icon="chat"
              >
                Ask on WhatsApp
              </ButtonLink>
            </div>
            {featured && (
              <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
                <AddressPlate address={featured.address} />
                <p className="leading-snug">
                  <span className="font-semibold">{featured.name}</span>
                  <span className="block text-muted">The building in the picture</span>
                </p>
              </div>
            )}
          </div>
          <div className="lg:col-span-6 lg:pt-8">
            <HeroBuilding image={featured?.cover_image ?? frontPicture} />
          </div>
        </div>
      </section>

      {featured && <FloorFinder projects={projects} />}
      <WhyUs />
      <WhereWeBuild projects={projects} />
      <LandWanted projects={projects} />
    </>
  )
}
