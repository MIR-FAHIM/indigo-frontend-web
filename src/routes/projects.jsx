import { latest } from '../api/client.js'
import { getProjects } from '../api/projects.js'
import { SampleTag } from '../components/notes.jsx'
import { pageMeta } from '../config/meta.js'
import { projectStatuses } from '../config/project-status.js'
import { BlueprintLines } from '../projects/blueprint-lines.jsx'
import { canGrow } from '../projects/building-steps.js'
import { MatchBoard } from '../projects/match-board.jsx'
import { OngoingCard } from '../projects/ongoing-card.jsx'
import { OtherStages } from '../projects/other-stages.jsx'
import { ProjectsOpening } from '../projects/projects-opening.jsx'

export const meta = ({ loaderData }) =>
  pageMeta({
    title: 'Projects',
    description: 'Ongoing, handed-over and planned apartment buildings by Indigo Landmark in Uttara, Dhaka.',
    path: '/projects',
    image: loaderData?.projects.find((project) => project.cover_image)?.cover_image,
  })

const load = async () => ({ projects: await getProjects() })
export const loader = () => load()
export const clientLoader = ({ serverLoader }) => latest(load, serverLoader)
clientLoader.hydrate = true

function Ongoing({ group: { key, label, intro, empty, projects } }) {
  const isSample = projects.some(({ sample_fields: samples }) =>
    ['status', 'flats', 'construction_progress'].some((field) => samples.includes(field)),
  )
  return (
    <section id={key} className="wrap py-16 lg:py-24">
      <BlueprintLines />
      <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-12">
        <h2 className="display text-5xl text-indigo lg:col-span-5 lg:text-6xl">{label}</h2>
        <div className="lg:col-span-7">
          <p className="max-w-2xl text-xl leading-normal">
            {projects.some(canGrow)
              ? 'In colour: what stands today. In lines: what comes next. Pull the slider, or tap a floor, to build it.'
              : projects.length > 0
                ? intro
                : empty}
          </p>
          {isSample && <SampleTag className="mt-3">Progress and availability are samples</SampleTag>}
        </div>
      </div>
      {projects.length > 0 && (
        <div className="mt-10 grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {projects.map((project) => (
            <OngoingCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  )
}

export default function Projects({ loaderData }) {
  const groups = projectStatuses.map((status) => ({
    ...status,
    projects: loaderData.projects.filter((project) => project.status === status.key),
  }))
  const [ongoing, ...others] = groups

  return (
    <>
      <ProjectsOpening
        projects={loaderData.projects}
        links={groups.map(({ key, label, projects }) => ({ id: key, label, count: projects.length }))}
      />
      <Ongoing group={ongoing} />
      {ongoing.projects.length > 1 && <MatchBoard projects={ongoing.projects} />}
      <OtherStages groups={others} />
    </>
  )
}
