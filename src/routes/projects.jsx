import { latest } from '../api/client.js'
import { getProjects } from '../api/projects.js'
import { AddressPlate } from '../components/address-plate.jsx'
import { ButtonLink } from '../components/button.jsx'
import { FlatStatusKey } from '../components/floor-stack.jsx'
import { JumpLinks } from '../components/jump-links.jsx'
import { SampleTag } from '../components/notes.jsx'
import { PageHeader } from '../components/page-header.jsx'
import { ProjectCard } from '../components/project-card.jsx'
import { pageMeta } from '../config/meta.js'
import { projectStatuses } from '../config/project-status.js'
import { ProjectVisual } from '../projects/project-visual.jsx'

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

function OngoingGroup({ projects }) {
  return (
    <>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-10 gap-y-3">
        <FlatStatusKey />
        {projects.some((project) => project.sample_fields.includes('status')) && (
          <SampleTag>Project status is a sample</SampleTag>
        )}
      </div>
      <div className="mt-8 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, position) => (
          <ProjectCard key={project.id} project={project} priority={position === 0} />
        ))}
      </div>
    </>
  )
}

// One wide row for each project, because its story matters more than its flats.
function StoryGroup({ projects, action }) {
  return (
    <div className="mt-10 grid gap-16">
      {projects.map((project) => (
        <article key={project.id} className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ProjectVisual
              project={project}
              sizes="(min-width: 1024px) 40vw, 60vw"
              drawingClassName="mx-auto h-[24rem] lg:h-[32rem]"
              pictureClassName="aspect-[4/5] w-full"
            />
          </div>
          <div className="lg:col-span-7">
            {project.is_sample && <SampleTag tone="night">Sample project</SampleTag>}
            <h3 className="display mt-4 text-4xl lg:text-5xl">{project.name}</h3>
            <p className="mt-4 max-w-lg text-xl leading-normal text-mist">{project.summary}</p>
            {project.address && <AddressPlate address={project.address} tone="night" className="mt-6" />}
            <ButtonLink to={`/projects/${project.slug}`} look="leaf" className="mt-7">
              {action}
            </ButtonLink>
          </div>
        </article>
      ))}
    </div>
  )
}

const looks = {
  ongoing: { section: '', title: 'text-indigo', intro: 'text-muted' },
  handed_over: { section: 'on-night bg-night text-white', title: '', intro: 'text-mist' },
  planned: { section: 'on-night blueprint bg-indigo text-white', title: '', intro: 'text-mist' },
}

export default function Projects({ loaderData }) {
  const groups = projectStatuses.map((status) => ({
    ...status,
    projects: loaderData.projects.filter((project) => project.status === status.key),
  }))

  return (
    <>
      <PageHeader title="Projects">
        <JumpLinks links={groups.map(({ key, label, projects }) => ({ id: key, label, count: projects.length }))} />
      </PageHeader>
      {groups.map(({ key, label, intro, empty, action, projects }) => (
        <section key={key} id={key} className={looks[key].section}>
          <div className="wrap py-14 lg:py-20">
            <h2 className={`display text-4xl lg:text-5xl ${looks[key].title}`}>{label}</h2>
            <p className={`mt-2 text-lg ${looks[key].intro}`}>{projects.length > 0 ? intro : empty}</p>
            {projects.length > 0 &&
              (key === 'ongoing' ? <OngoingGroup projects={projects} /> : <StoryGroup projects={projects} action={action} />)}
          </div>
        </section>
      ))}
    </>
  )
}
