import { useState } from 'react'
import { useFetcher, useSearchParams } from 'react-router'
import { adminGet, adminMeta, adminSave } from '../../admin/client.js'
import { StatusLabel, UndoButton } from '../../admin/flat-change.jsx'
import { FloorPhoto } from '../../admin/floor-photo.jsx'
import { when } from '../../admin/times.js'
import { useFlatChange } from '../../admin/use-flat-change.js'
import { FloorStack } from '../../components/floor-stack.jsx'
import { startingFloor } from '../../components/nearest-flat.js'
import { countAvailable, flatStatuses } from '../../config/project-status.js'

export const meta = adminMeta('Flats')

export const clientLoader = ({ request }) => adminGet(request, '/flats')

export async function clientAction({ request }) {
  const input = await request.json()
  if (input.slug) {
    const { slug, isSample } = input
    return adminSave('PUT', `/projects/${slug}/sample-flats`, { is_sample: isSample })
  }
  const { flatId, was, status } = input
  return adminSave('PATCH', `/flats/${flatId}`, { was, status }, { flatId, status })
}

function BuildingTabs({ projects, current, onPick }) {
  return (
    <fieldset className="grid grid-cols-3 gap-2">
      <legend className="sr-only">Building</legend>
      {projects.map((project) => (
        <button
          key={project.slug}
          type="button"
          aria-pressed={project === current}
          onClick={() => onPick(project)}
          className="flex items-end gap-3 rounded-sm border border-muted/50 p-2.5 text-left transition-colors hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-sky aria-pressed:outline-1 aria-pressed:outline-indigo sm:p-3"
        >
          <FloorStack flats={project.flats} className="hidden h-14 w-6 shrink-0 sm:flex" />
          <span className="leading-tight">
            <span className="block font-semibold">{project.name.replace('Indigo ', '')}</span>
            <span className="block text-base text-muted">
              {countAvailable(project.flats)} of {project.flats.length} left
            </span>
          </span>
        </button>
      ))}
    </fieldset>
  )
}

function FloorRows({ flats, floor, onPick }) {
  return (
    <ul className="border-t border-line">
      {[...flats].reverse().map((flat) => (
        <li key={flat.id} className="border-b border-line">
          <button
            type="button"
            aria-pressed={flat.floor === floor}
            onClick={() => onPick(flat.floor)}
            className="flex min-h-12 w-full items-center justify-between gap-3 px-3 pt-0.5 text-left transition-colors hover:bg-sky aria-pressed:bg-indigo aria-pressed:text-white lg:min-h-16 lg:px-5 lg:text-lg"
          >
            <span className="font-semibold">{flat.name}</span>
            <span className="w-26 lg:w-32">
              <StatusLabel status={flat.status} onIndigo={flat.floor === floor} />
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function StatusPanel({ flat, isPublished, saving, result, onChange }) {
  const { last_change: last, name, status } = flat
  const problem = result?.flatId === flat.id && result.problem
  const canUndo = last?.to === status && !saving
  return (
    <div className="sticky bottom-16 z-10 -mx-5 border-t border-line bg-white px-5 pt-3 pb-3 sm:mx-0 sm:px-0 lg:static lg:border-0 lg:p-0">
      <fieldset>
        <legend className="text-lg font-semibold lg:display lg:text-4xl lg:text-indigo">{name} is</legend>
        <div className="mt-2 grid grid-cols-3 gap-2 lg:mt-5 lg:grid-cols-1">
          {Object.entries(flatStatuses).map(([key, { label, swatch }]) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === status}
              disabled={Boolean(saving)}
              onClick={() => key !== status && onChange(flat, key)}
              className="flex min-h-13 items-center justify-center gap-2 rounded-sm border border-muted/70 pt-0.5 font-semibold transition-colors enabled:hover:border-indigo aria-pressed:border-indigo aria-pressed:bg-indigo aria-pressed:text-white lg:min-h-14 lg:justify-start lg:gap-3 lg:px-5 lg:text-lg"
            >
              <span
                className={`-mt-1 size-3.5 ${swatch} ${key === status ? 'ring-1 ring-white' : ''}`}
                aria-hidden="true"
              />
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-2 flex min-h-11 items-center justify-between gap-3 text-base leading-snug lg:mt-4">
        <p aria-live="polite" className={problem ? 'font-semibold text-brick' : 'text-muted'}>
          {saving
            ? 'Saving…'
            : problem ||
              (last
                ? `Set by ${last.by}. ${when(last.at)}`
                : `Tap a floor, then its status.${isPublished ? ' The website changes at once.' : ''}`)}
        </p>
        {canUndo && <UndoButton onClick={() => onChange(flat, last.from)} />}
      </div>
    </div>
  )
}

// The website says "Sample availability" until somebody confirms the real numbers here.
function SampleMark({ project }) {
  const { submit, state, data } = useFetcher()
  const { slug, name, has_sample_flats: isSample } = project
  const mark = (next) => submit({ slug, isSample: next }, { method: 'put', encType: 'application/json' })
  return (
    <section
      className={`mt-10 max-w-3xl border-t pt-5 ${isSample ? 'border-dashed border-brick' : 'border-line'}`}
      aria-label="Sample mark"
    >
      <p>
        {isSample
          ? `The website still says "Sample availability" for ${name}. When every floor above is right, take that mark off.`
          : `The website shows the flats of ${name} as real, without a "Sample" mark.`}
      </p>
      <button
        type="button"
        disabled={state !== 'idle'}
        onClick={() => mark(!isSample)}
        className="mt-3 min-h-12 rounded-sm border border-indigo/35 px-5 pt-0.5 font-semibold text-indigo transition-colors hover:border-indigo hover:bg-sky disabled:opacity-50"
      >
        {isSample ? 'These floors are right, take the mark off' : 'Put the "Sample" mark back'}
      </button>
      <p role="alert" className="mt-3 font-semibold text-brick empty:hidden">
        {state === 'idle' && data?.problem}
      </p>
    </section>
  )
}

// Links from the Today page name a building, and sometimes a floor.
function firstPick(projects, params) {
  const project = projects.find(({ slug }) => slug === params.get('building')) ?? projects[0]
  return project && { slug: project.slug, floor: Number(params.get('floor')) || startingFloor(project) }
}

export default function Flats({ loaderData: projects }) {
  const [params] = useSearchParams()
  const [picked, setPicked] = useState(() => firstPick(projects, params))
  const { change, saving, result } = useFlatChange('flats')

  if (projects.length === 0) return <p className="text-lg">No building has flats yet.</p>

  // While a change is being saved, the page already shows the new status.
  const shown = projects.map((project) => ({
    ...project,
    flats: project.flats.map((flat) => (flat.id === saving?.flatId ? { ...flat, status: saving.status } : flat)),
  }))
  const project = shown.find((item) => item.slug === picked.slug) ?? shown[0]
  const flat = project.flats.find((item) => item.floor === picked.floor) ?? project.flats[0]
  const hasPhoto = project.floor_picture && project.flats.every(({ outline }) => outline)
  // The address follows along, so a reload or a new sign-in comes back to the same floor.
  function pick(next, floor) {
    setPicked({ slug: next.slug, floor })
    window.history.replaceState(window.history.state, '', `?${new URLSearchParams({ building: next.slug, floor })}`)
  }
  const pickFloor = (floor) => pick(project, floor)

  return (
    <>
      <h1 className="display text-4xl text-indigo lg:text-5xl">Flats</h1>
      <div className="mt-5 max-w-3xl lg:mt-8">
        <BuildingTabs projects={shown} current={project} onPick={(next) => pick(next, startingFloor(next))} />
      </div>
      <div className="mt-5 lg:mt-8 lg:grid lg:grid-cols-12 lg:gap-10">
        <div className={`grid lg:col-span-8 ${hasPhoto ? 'grid-cols-[5fr_8fr] gap-3 lg:grid-cols-2 lg:gap-6' : ''}`}>
          {hasPhoto && <FloorPhoto key={project.slug} project={project} floor={flat.floor} onPick={pickFloor} />}
          <FloorRows flats={project.flats} floor={flat.floor} onPick={pickFloor} />
        </div>
        <div className="mt-4 lg:col-span-4 lg:mt-0">
          <StatusPanel
            flat={flat}
            isPublished={project.is_published}
            saving={saving}
            result={result}
            onChange={(item, status) => change(item.id, item.status, status)}
          />
        </div>
      </div>
      {project.is_published ? (
        <SampleMark key={project.slug} project={project} />
      ) : (
        <p className="mt-10 max-w-3xl border-t border-line pt-5">{project.name} is not on the website yet.</p>
      )}
    </>
  )
}
