import { useState } from 'react'
import { latest } from '../api/client.js'
import { getProjects } from '../api/projects.js'
import { startingFloor } from '../components/nearest-flat.js'
import { companyFacts, pageMeta } from '../config/meta.js'
import { cutoutOf } from '../home/cutouts.js'
import { HomeFinder } from '../home/home-finder.jsx'
import { LandWanted } from '../home/land-wanted.jsx'
import { Opening } from '../home/opening.jsx'
import { PlanVisit } from '../home/plan-visit.jsx'
import { Rising } from '../home/rising.jsx'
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
  // The home that the visitor is looking at, from the opening or the board.
  const [home, setHome] = useState(() => projects[0] && { slug: projects[0].slug, floor: startingFloor(projects[0]) })
  const rising = projects.filter((project) => project.construction_progress)
  const show = (project, floor) => setHome({ slug: project.slug, floor })

  return (
    <>
      <Opening
        project={projects.find(cutoutOf)}
        frontPicture={projects[0]?.cover_image ?? frontPicture}
        hasHomes={projects.length > 0}
        onShow={show}
      />
      {home && projects.length > 0 && <HomeFinder projects={projects} picked={home} onPick={show} />}
      {rising.length > 0 && <Rising projects={rising} />}
      <WhyUs />
      <PlanVisit projects={projects} />
      <LandWanted projects={projects} />
    </>
  )
}
