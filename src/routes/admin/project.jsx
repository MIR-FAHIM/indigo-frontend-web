import { Link, redirect, useSearchParams } from 'react-router'
import { adminGet, adminMeta, saveForm } from '../../admin/client.js'
import { partsOf } from '../../admin/project-parts.js'
import { DeleteProject, PublishPanel } from '../../admin/publish-panel.jsx'
import { useIsOwner } from '../../admin/use-is-owner.js'
import { ButtonLink } from '../../components/button.jsx'
import { Icon } from '../../components/icon.jsx'
import { statusLabel } from '../../config/project-status.js'

export const meta = adminMeta('Project')

// The address says which building and which part of it: ?building=indigo-delera&part=address
export async function clientLoader({ request }) {
  const slug = new URL(request.url).searchParams.get('building')
  return { project: slug ? await adminGet(request, `/projects/${encodeURIComponent(slug)}`) : null }
}

// Every part sends its own change: { method, path, body }.
export async function clientAction({ request }) {
  const { method, path, body } = await request.json()
  const answer = await saveForm(method, path, body)
  const isDeleted = method === 'DELETE' && answer.problem === null && !path.includes('/pictures/')
  return isDeleted ? redirect('/admin/projects') : answer
}

function PartList({ parts, slug, current }) {
  return (
    <ul className="mt-7 border-t border-line">
      {parts.map(({ key, title, line }) => (
        <li key={key} className="border-b border-line">
          <Link
            to={`/admin/project?${new URLSearchParams({ building: slug, part: key })}`}
            preventScrollReset
            aria-current={key === current ? 'true' : undefined}
            className="flex min-h-16 items-center gap-3 border-l-4 border-transparent py-3 pl-3 transition-colors hover:bg-sky lg:aria-[current]:border-l-leaf lg:aria-[current]:bg-sky"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-lg leading-snug font-semibold">{title}</span>
              <span className="block truncate leading-snug text-muted">{line}</span>
            </span>
            <Icon name="arrow" className="mr-2 size-5 text-indigo lg:hidden" />
          </Link>
        </li>
      ))}
    </ul>
  )
}

const backLink = '-mt-2 mb-3 inline-flex min-h-12 items-center gap-2 font-semibold text-indigo'

export default function Project({ loaderData: { project } }) {
  const [params] = useSearchParams()
  const isOwner = useIsOwner()

  if (!project) {
    return (
      <>
        <h1 className="display text-4xl text-indigo lg:text-5xl">Not found</h1>
        <p className="mt-4 text-lg">This project is not there any more.</p>
        <ButtonLink to="/admin/projects" className="mt-6">
          See all projects
        </ButtonLink>
      </>
    )
  }

  const { slug, name } = project
  const parts = partsOf(project, isOwner).map((part) => ({ ...part, line: part.sum(project) }))
  // A phone shows the list or one part. A computer shows both, starting with the first part.
  const picked = parts.find(({ key }) => key === params.get('part'))
  const { key, title, Form, list } = picked ?? parts[0]

  return (
    <div className="grid grid-cols-1 gap-x-14 lg:grid-cols-12">
      <div className={`lg:col-span-5 lg:block ${picked ? 'hidden' : ''}`}>
        <Link to="/admin/projects" className={backLink}>
          <Icon name="back" className="-mt-1 size-5" />
          All projects
        </Link>
        <h1 className="display text-4xl text-indigo lg:text-5xl">{name}</h1>
        <p className="mt-2 text-lg text-muted">
          {statusLabel(project.status)}
          {project.is_sample && ', a sample project'}
        </p>
        <PublishPanel project={project} isOwner={isOwner} />
        <PartList parts={parts} slug={slug} current={key} />
        {isOwner && <DeleteProject project={project} />}
      </div>
      <div className={`min-w-0 lg:col-span-7 lg:block lg:border-l lg:border-line lg:pl-14 ${picked ? '' : 'hidden'}`}>
        <Link to={`/admin/project?building=${slug}`} className={`${backLink} lg:hidden`}>
          <Icon name="back" className="-mt-1 size-5" />
          {name}
        </Link>
        <h2 className="display mb-6 text-3xl text-indigo lg:text-4xl">{title}</h2>
        <Form key={`${slug} ${key}`} project={project} list={list} />
      </div>
    </div>
  )
}
