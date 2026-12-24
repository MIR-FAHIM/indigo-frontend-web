import { BuildingDrawing } from '../../components/building-drawing.jsx'
import { TextField } from '../../forms/text-field.jsx'
import { Stepper, Tick } from '../fields.jsx'
import { ListEditor } from '../list-editor.jsx'
import { withKeys, withoutKeys } from '../list-keys.js'
import { PartForm } from '../part-form.jsx'
import { useDraft } from '../use-draft.js'

const usualStages = [
  ['Foundation', 'Piles, basement tank and the ground floor columns.'],
  ['Structure', 'Columns and slabs, one floor at a time.'],
  ['Walls and windows', 'Brickwork, window frames and balcony railings.'],
  ['Water and electricity', 'Pipes, wiring, lift and generator.'],
  ['Finishing', 'Tiles, paint, doors and planting.'],
  ['Handover', 'Final checks with each owner, then the keys.'],
].map(([name, text]) => ({ name, text }))

// `current` is the place of the stage being worked on. After the last one, everything is done.
function currentStage(stages) {
  const place = stages.findIndex(({ status }) => status !== 'done')
  return place === -1 ? stages.length : place
}
const statusAt = (place, current) => (place < current ? 'done' : place === current ? 'now' : 'next')

export function Progress({ project }) {
  const saved = project.construction_progress
  const draft = useDraft(() => ({
    built: saved?.floors_built ?? 0,
    current: saved ? currentStage(saved.stages) : 0,
    stages: withKeys(saved ? saved.stages.map(({ name, text }) => ({ name, text })) : usualStages),
    isReal: false,
  }))
  const { values, change } = draft
  const { built, current, stages, isReal } = values
  const { floors } = project

  function save() {
    draft.save('PATCH', `/projects/${project.slug}`, {
      construction_progress: {
        floors_built: built,
        stages: withoutKeys(stages).map((stage, place) => ({ ...stage, status: statusAt(place, current) })),
      },
      ...(isReal && { sample_fields: project.sample_fields.filter((mark) => mark !== 'construction_progress') }),
    }, stages.length === 0 ? 'Keep at least one stage.' : null)
  }

  const choices = [...stages.map(({ key, name }) => ({ key, name })), { key: 'done', name: 'Everything is done' }]
  return (
    <PartForm draft={draft} isPublished={project.is_published} onSave={save}>
      <div className="flex items-center gap-4 sm:gap-10">
        <div className="w-[30vw] max-w-44 shrink-0 bg-sky px-2 pt-4">
          <BuildingDrawing floors={floors} built={built} label={`Drawing with ${built} of ${floors} floors up`} className="w-full" />
        </div>
        <Stepper
          label="Floors that are up"
          hint="Count a floor when its roof slab is cast."
          value={Math.min(built, floors)}
          min={0}
          max={floors}
          onChange={(next) => change({ built: next })}
          format={(value) => `${value} of ${floors}`}
        />
      </div>
      <fieldset>
        <legend className="text-xl font-semibold">What are you working on now?</legend>
        <div className="mt-3 divide-y divide-line border-y border-line">
          {choices.map(({ key, name }, place) => (
            <label
              key={key}
              className="flex min-h-12 cursor-pointer items-center gap-3 px-3 py-2 leading-snug transition-colors hover:bg-sky has-checked:bg-indigo has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-indigo"
            >
              <input
                type="radio"
                name="stage"
                className="sr-only"
                checked={place === Math.min(current, stages.length)}
                onChange={() => change({ current: place })}
              />
              <span
                aria-hidden="true"
                className={`size-4 shrink-0 border-2 ${place < current ? 'border-indigo bg-indigo' : place === current ? 'border-leaf bg-leaf' : 'border-indigo/40'}`}
              />
              <span className="pt-0.5 font-semibold">{name || 'New stage'}</span>
              {place < current && <span className="ml-auto pt-0.5 text-muted">Done</span>}
            </label>
          ))}
        </div>
      </fieldset>
      <details className="group">
        <summary className="min-h-12 cursor-pointer py-2 font-semibold text-indigo">Change the names of the stages</summary>
        <div className="mt-3">
          <ListEditor
            items={stages}
            onChange={(next) => change({ stages: next, current: Math.min(current, next.length) })}
            blank={{ name: '', text: '' }}
            noun="stage"
            max={12}
          >
            {(stage, changeStage) => (
              <>
                <TextField label="Name" required maxLength={120} value={stage.name} onChange={(name) => changeStage({ name })} />
                <TextField
                  label="In a few words"
                  required
                  maxLength={600}
                  value={stage.text}
                  onChange={(text) => changeStage({ text })}
                />
              </>
            )}
          </ListEditor>
        </div>
      </details>
      {project.sample_fields.includes('construction_progress') && (
        <Tick checked={isReal} onChange={(next) => change({ isReal: next })}>
          This is the real progress. Take the “Sample progress” mark off.
        </Tick>
      )}
    </PartForm>
  )
}
