import { Link, useFetcher } from 'react-router'
import { adminGet, adminMeta, adminSave } from '../../admin/client.js'
import { useIsOwner } from '../../admin/use-is-owner.js'
import { BuildingDrawing } from '../../components/building-drawing.jsx'
import { ButtonLink } from '../../components/button.jsx'
import { Icon } from '../../components/icon.jsx'
import { SampleTag } from '../../components/notes.jsx'
import { Picture } from '../../components/picture.jsx'
import { projectStatuses } from '../../config/project-status.js'

export const meta = adminMeta('Projects')

export const clientLoader = ({ request }) => adminGet(request, '/projects')

export async function clientAction({ request }) {
  const { slugs } = await request.json()
  return adminSave('PUT', '/project-order', { slugs })
}

function ProjectRow({ project, move }) {
  const { slug, name, floors, cover_image: cover, is_published: isPublished, missing } = project
  return (
    <li className="flex items-center gap-2 border-b border-line">
      <Link
        to={`/admin/project?building=${slug}`}
        className="flex min-w-0 flex-1 items-center gap-4 py-3 transition-colors hover:text-indigo"
      >
        <span className="flex h-24 w-18 shrink-0 items-end justify-center overflow-hidden rounded-sm bg-sky">
          {cover ? (
            <Picture image={cover} sizes="4.5rem" className="size-full" />
          ) : (
            <BuildingDrawing floors={floors} label="" className="h-20" />
          )}
        </span>
        <span className="min-w-0">
          <span className="block text-xl leading-tight font-semibold">{name}</span>
          <span className="mt-1 block leading-snug text-muted">
            {isPublished && 'On the website'}
            {!isPublished && missing.length > 0 && `Not on the website. Still needs ${missing.map(({ text }) => text).join(', ')}.`}
            {!isPublished && missing.length === 0 && 'Not on the website. Ready to go.'}
          </span>
          {project.is_sample && <SampleTag className="mt-2">Sample project</SampleTag>}
        </span>
      </Link>
      {move && (
        <span className="flex shrink-0 flex-col">
          {[
            ['up', -1],
            ['down', 1],
          ].map(([icon, step]) => (
            <button
              key={icon}
              type="button"
              aria-label={`Move ${name} ${icon}`}
              disabled={!move.can(step)}
              onClick={() => move.go(step)}
              className="grid size-12 place-items-center rounded-sm text-indigo transition-colors enabled:hover:bg-sky disabled:opacity-25"
            >
              <Icon name={icon} />
            </button>
          ))}
        </span>
      )}
    </li>
  )
}

export default function Projects({ loaderData }) {
  const isOwner = useIsOwner()
  const { submit, json, state, data } = useFetcher()
  // While a new order is being saved, the page already shows it.
  const order = json?.slugs ?? loaderData.map(({ slug }) => slug)
  const projects = loaderData.toSorted((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug))

  function swap(one, other) {
    const slugs = projects.map(({ slug }) => slug)
    const [a, b] = [slugs.indexOf(one.slug), slugs.indexOf(other.slug)]
    ;[slugs[a], slugs[b]] = [slugs[b], slugs[a]]
    submit({ slugs }, { method: 'put', encType: 'application/json' })
  }

  return (
    <div className="max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <h1 className="display text-4xl text-indigo lg:text-5xl">Projects</h1>
        {isOwner && (
          <ButtonLink to="/admin/new-project" icon="plus">
            Add a project
          </ButtonLink>
        )}
      </div>
      {!isOwner && <p className="mt-3 text-lg text-muted">You can change the pictures. The owner changes the rest.</p>}
      <p role="alert" className="mt-4 font-semibold text-brick empty:hidden">
        {state === 'idle' && data?.problem}
      </p>
      {projectStatuses.map(({ key, label }) => {
        const group = projects.filter(({ status }) => status === key)
        return (
          <section key={key} className="mt-9 lg:mt-12">
            <h2 className="text-2xl font-semibold">{label}</h2>
            {key === 'ongoing' && group.length > 1 && (
              <p className="mt-1 leading-snug text-muted">The first one on the website is at the top of the home page.</p>
            )}
            <ul className="mt-4 border-t border-line">
              {group.map((project, place) => (
                <ProjectRow
                  key={project.slug}
                  project={project}
                  move={
                    isOwner &&
                    group.length > 1 && {
                      can: (step) => Boolean(group[place + step]),
                      go: (step) => swap(project, group[place + step]),
                    }
                  }
                />
              ))}
              {group.length === 0 && <li className="border-b border-line py-4 text-muted">None yet.</li>}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
