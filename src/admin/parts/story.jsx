import { TextField } from '../../forms/text-field.jsx'
import { toNumber, toText } from '../field-values.js'
import { ListEditor } from '../list-editor.jsx'
import { withKeys } from '../list-keys.js'
import { PartForm } from '../part-form.jsx'
import { useDraft } from '../use-draft.js'

// The lists that tell a building's story. `fields` are [name, label, settings for the text field].
// A field with `inputMode: 'numeric'` is a number.
const lists = {
  milestones: {
    noun: 'milestone',
    intro: 'From the empty plot to the keys, oldest first. The drawing on the page grows along with them.',
    fields: [
      ['title', 'What happened', { maxLength: 120 }],
      ['when', 'When', { required: false, maxLength: 40, placeholder: 'May 2024' }],
      ['text', 'In a few words', { long: true, maxLength: 600 }],
      [
        'floors_built',
        'Floors up at that time',
        {
          required: false,
          maxLength: 2,
          inputMode: 'numeric',
          pattern: String.raw`\d+`,
          title: 'A number',
          hint: '0 is the ground floor. Leave it empty for an empty plot.',
        },
      ],
    ],
  },
  problems_solved: {
    noun: 'problem',
    intro: 'What was difficult about this building, and what you did about it.',
    fields: [
      ['problem', 'The problem', { maxLength: 120 }],
      ['solution', 'What you did', { long: true, maxLength: 600 }],
    ],
  },
  achievements: {
    noun: 'achievement',
    intro: 'Something you are proud of: a date you kept, a number, an award.',
    fields: [
      ['title', 'What you achieved', { maxLength: 120 }],
      ['text', 'In a few words', { long: true, maxLength: 600 }],
    ],
  },
  reviews: {
    noun: 'review',
    intro: 'The words of the families who live there. Ask them before you use their name. The first one is shown largest.',
    fields: [
      ['quote', 'Their own words', { long: true, maxLength: 600 }],
      ['name', 'Name', { maxLength: 60 }],
      ['detail', 'Where they live', { required: false, maxLength: 60, placeholder: 'Floor 5' }],
    ],
  },
  concept: {
    noun: 'idea',
    intro: 'What you have in mind so far. Visitors shape their own version above it.',
    fields: [
      ['title', 'The idea', { maxLength: 120 }],
      ['text', 'In a few words', { long: true, maxLength: 600 }],
    ],
  },
}

export function Story({ project, list }) {
  const { noun, intro, fields } = lists[list]
  const asText = (item) => Object.fromEntries(fields.map(([key]) => [key, toText(item[key])]))
  const asSaved = (item) =>
    Object.fromEntries(
      fields.map(([key, , { inputMode }]) => [key, inputMode === 'numeric' ? toNumber(item[key]) : item[key]]),
    )
  const draft = useDraft(() => ({ items: withKeys(project[list].map(asText)) }))
  const { items } = draft.values

  return (
    <PartForm
      draft={draft}
      isPublished={project.is_published}
      onSave={() => draft.save('PATCH', `/projects/${project.slug}`, { [list]: items.map(asSaved) })}
    >
      <p className="max-w-2xl text-lg text-muted">{intro}</p>
      <ListEditor
        items={items}
        onChange={(next) => draft.change({ items: next })}
        blank={asText({})}
        noun={noun}
        empty="Nothing yet. While this list is empty, its section stays off the page."
      >
        {(item, change) =>
          fields.map(([key, label, { required = true, ...settings }]) => (
            <TextField
              key={key}
              label={label}
              required={required}
              optional={!required}
              value={item[key]}
              onChange={(text) => change({ [key]: text })}
              {...settings}
            />
          ))
        }
      </ListEditor>
    </PartForm>
  )
}
