import { data, redirect } from 'react-router'
import { usesSampleData } from '../api/client.js'
import { getProject, getProjects } from '../api/projects.js'
import { pageMeta } from '../config/meta.js'
import { nothingYet } from '../config/nothing-yet.js'
import { HandedOverProject } from '../projects/handed-over-project.jsx'
import { OngoingProject } from '../projects/ongoing-project.jsx'
import { OtherProjects } from '../projects/other-projects.jsx'
import { PlannedProject } from '../projects/planned-project.jsx'

const pages = { ongoing: OngoingProject, handed_over: HandedOverProject, planned: PlannedProject }

export const meta = ({ loaderData, params }) =>
  loaderData
    ? pageMeta({
        title: loaderData.project.name,
        description: loaderData.project.summary,
        path: `/projects/${params.slug}`,
        image: loaderData.project.cover_image,
        hidden: loaderData.project.is_sample,
      })
    : []

async function loadPage(slug) {
  const [project, projects] = await Promise.all([getProject(slug), getProjects()])
  const others = projects
    .filter((item) => item.slug !== slug && item.cover_image && item.address)
    .slice(0, 3)
    .map(({ slug, name, status, cover_image, address }) => ({ slug, name, status, cover_image, address }))
  return { project, others }
}

export async function loader({ params }) {
  if (params.slug === nothingYet) throw redirect('/projects')
  const page = await loadPage(params.slug)
  if (!page.project) throw data(null, { status: 404 })
  return page
}

// As on the home page: ask the API for the latest flat status on every visit.
export async function clientLoader({ params, serverLoader }) {
  if (usesSampleData) return serverLoader()
  const page = await loadPage(params.slug).catch(() => serverLoader())
  if (!page.project) throw data(null, { status: 404 })
  return page
}
clientLoader.hydrate = true

export default function Project({ loaderData }) {
  const { project, others } = loaderData
  const Page = pages[project.status]
  return (
    <>
      <article>
        <Page project={project} />
      </article>
      <OtherProjects projects={others} />
    </>
  )
}
