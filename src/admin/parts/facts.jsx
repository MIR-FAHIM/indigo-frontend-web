import { projectStatuses } from '../../config/project-status.js'
import { Choices } from '../../forms/choices.jsx'
import { TextField } from '../../forms/text-field.jsx'
import { toNumber, toText } from '../field-values.js'
import { Stepper, Tick } from '../fields.jsx'
import { PartForm } from '../part-form.jsx'
import { useDraft } from '../use-draft.js'

const numbers = [
  ['plot_size_katha', 'Plot size, in katha', 'decimal'],
  ['car_parking', 'Car parking spaces', 'numeric'],
  ['bedrooms', 'Bedrooms in each flat', 'numeric'],
  ['bathrooms', 'Bathrooms in each flat', 'numeric'],
  ['balconies', 'Balconies of each flat', 'numeric'],
]
const isSampleStatus = ({ sample_fields: marks, status }) => status === 'ongoing' && marks.includes('status')

export function Facts({ project }) {
  const draft = useDraft({
    name: project.name,
    status: project.status,
    summary: project.summary,
    type: project.type,
    facing: toText(project.facing),
    floors: project.floors,
    ...Object.fromEntries(numbers.map(([key]) => [key, toText(project[key])])),
    isReal: false,
  })
  const { values, change } = draft
  const isOngoing = values.status === 'ongoing'
  const field = (name) => ({ value: values[name], onChange: (text) => change({ [name]: text }) })

  function save() {
    const { name, status, summary, type, facing, floors, isReal } = values
    draft.save('PATCH', `/projects/${project.slug}`, {
      name,
      status,
      summary,
      ...(isOngoing
        ? { type, facing, ...Object.fromEntries(numbers.map(([key]) => [key, toNumber(values[key])])) }
        : { floors }),
      ...(isReal && { is_sample: false, sample_fields: project.sample_fields.filter((mark) => mark !== 'status') }),
    })
  }

  return (
    <PartForm draft={draft} isPublished={project.is_published} onSave={save}>
      <TextField label="Name" required maxLength={60} {...field('name')} />
      <Choices
        name="status"
        legend="Where is it now?"
        options={projectStatuses}
        value={values.status}
        onChange={(status) => change({ status })}
      />
      <TextField
        label="Short description"
        hint="One or two sentences, under the name on its page. Google and Facebook show them too."
        long
        required
        maxLength={400}
        {...field('summary')}
      />
      {isOngoing ? (
        <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
          <TextField label="Type of building" required maxLength={60} {...field('type')} />
          <TextField label="Facing" placeholder="East" maxLength={30} {...field('facing')} />
          {numbers.map(([key, label, inputMode]) => (
            <TextField
              key={key}
              label={label}
              inputMode={inputMode}
              pattern={inputMode === 'decimal' ? String.raw`\d+(\.\d+)?` : String.raw`\d+`}
              title="A number"
              maxLength={6}
              {...field(key)}
            />
          ))}
        </div>
      ) : (
        <Stepper
          label="Floors with a flat"
          hint="The ground floor is extra."
          value={values.floors}
          min={1}
          max={30}
          onChange={(floors) => change({ floors })}
        />
      )}
      {(project.is_sample || isSampleStatus(project)) && (
        <Tick checked={values.isReal} onChange={(isReal) => change({ isReal })}>
          {project.is_sample
            ? 'This is a real building now. Take the “Sample project” mark off, and show it in all our lists.'
            : 'This building really is ongoing. Take the “Sample status” mark off.'}
        </Tick>
      )}
    </PartForm>
  )
}
