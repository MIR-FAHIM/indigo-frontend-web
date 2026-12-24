import { Link } from 'react-router'
import { adminGet, adminMeta } from '../../admin/client.js'
import { HandedOverProject } from '../../projects/handed-over-project.jsx'
import { OngoingProject } from '../../projects/ongoing-project.jsx'
import { PlannedProject } from '../../projects/planned-project.jsx'

export const meta = adminMeta('Preview')

const pages = { ongoing: OngoingProject, handed_over: HandedOverProject, planned: PlannedProject }

export async function clientLoader({ request }) {
  const slug = new URL(request.url).searchParams.get('building') ?? ''
  const project = await adminGet(request, `/projects/${encodeURIComponent(slug)}`)
  return { project: project?.missing?.length === 0 ? project : null }
}

// Links inside the page, such as "Pick your floor", drop the building from the address.
export const shouldRevalidate = ({ nextUrl, defaultShouldRevalidate }) =>
  nextUrl.searchParams.has('building') && defaultShouldRevalidate

// A project's page as visitors will see it, before it is on the website.
export default function Preview({ loaderData: { project } }) {
  const Page = project && pages[project.status]
  const back = project ? `/admin/project?building=${project.slug}` : '/admin/projects'
  return (
    <>
      <div className="sticky top-0 z-20 flex min-h-14 items-center justify-between gap-4 bg-leaf px-5 text-night">
        <p className="pt-0.5 leading-tight font-semibold">
          {project ? 'Preview. Only people in the panel see this.' : 'There is nothing to preview here.'}
        </p>
        <Link to={back} className="shrink-0 py-3 font-semibold underline underline-offset-4">
          Back to the panel
        </Link>
      </div>
      <main id="content">{Page && <Page project={project} />}</main>
    </>
  )
}
