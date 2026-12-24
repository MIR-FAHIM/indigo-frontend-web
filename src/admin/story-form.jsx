import { useState } from 'react'
import { Button } from '../components/button.jsx'
import { longDate } from '../config/dates.js'
import { Choices } from '../forms/choices.jsx'
import { TextField } from '../forms/text-field.jsx'
import { ConfirmDialog } from './confirm-dialog.jsx'
import { PictureChoice } from './fields.jsx'
import { PartForm } from './part-form.jsx'
import { PictureField } from './picture-field.jsx'
import { StoryPreview } from './story-preview.jsx'
import { dayKey } from './times.js'
import { useChange } from './use-change.js'
import { useDraft } from './use-draft.js'

const blank = { title: '', excerpt: '', body: '', project: null, image: null, published_on: null }

const days = [
  { key: 'draft', label: 'Not yet' },
  { key: 'day', label: 'On this day' },
]

function whatHappens(day, today) {
  if (day === null) return 'It stays a draft. Only people in the panel see it.'
  if (day > today) return `It waits, and appears by itself on ${longDate(day)}.`
  return 'It is on the website as soon as you save it.'
}

// Writes a new story, or changes `story`. `projects` are the buildings it can be about.
export function StoryForm({ story, projects }) {
  const draft = useDraft(() =>
    Object.fromEntries(Object.keys(blank).map((key) => [key, (key === 'project' ? story?.project?.slug : story?.[key]) ?? blank[key]])),
  )
  const [sending, setSending] = useState(0)
  const [isPreviewing, setIsPreviewing] = useState(false)
  const [today] = useState(() => dayKey(new Date()))
  const { values, change } = draft
  const { title, excerpt, body, image, published_on: day } = values

  const building = projects.find(({ slug }) => slug === values.project)
  // A building's picture has its description already.
  const isUploaded = image && !projects.some(({ pictures }) => pictures.some(({ id }) => id === image.id))

  function save() {
    const { project, published_on } = values
    draft.save(
      story ? 'PATCH' : 'POST',
      story ? `/news/${story.id}` : '/news',
      { title, excerpt, body, project, published_on, image_id: image?.id ?? null, image_alt: isUploaded ? image.alt : null },
      sending > 0 ? 'The picture is still on its way. Save again in a moment.' : undefined,
    )
  }

  return (
    <PartForm draft={draft} isPublished={day !== null && day <= today} onSave={save}>
      <TextField
        label="Title"
        placeholder="Floor 5 of Indigo Delera is ready"
        required
        maxLength={120}
        value={title}
        onChange={(text) => change({ title: text })}
      />
      <TextField
        label="In one or two sentences"
        hint="Stands in the list of news, at the top of the story, and with the link on Facebook."
        long
        required
        maxLength={300}
        value={excerpt}
        onChange={(text) => change({ excerpt: text })}
      />
      <TextField
        label="The story"
        hint="Leave an empty line where a new paragraph starts."
        long
        rows={12}
        required
        maxLength={15000}
        value={body}
        onChange={(text) => change({ body: text })}
      />
      {projects.length > 0 && (
        <Choices
          name="project"
          legend="Which building is it about?"
          options={[
            { key: null, label: 'None' },
            ...projects.map(({ slug, name }) => ({ key: slug, label: name.replace('Indigo ', '') })),
          ]}
          value={values.project}
          onChange={(slug) => change({ project: slug })}
        />
      )}
      <div className="grid min-w-0 gap-6">
        <PictureField
          label="Picture"
          value={image}
          name={title || 'News'}
          shape="size-32"
          onChange={(picture) => change({ image: picture && { ...picture, alt: '' } })}
          setSending={setSending}
        />
        {isUploaded && (
          <TextField
            label="What do we see in it?"
            hint="Read aloud to people who cannot see the picture."
            required
            maxLength={200}
            value={image.alt}
            onChange={(text) => change({ image: { ...image, alt: text } })}
          />
        )}
        {building?.pictures.length > 0 && (
          <PictureChoice
            legend={`Or a picture of ${building.name}`}
            pictures={building.pictures}
            value={image?.id}
            onChange={(id) => change({ image: building.pictures.find((picture) => picture.id === id) })}
          />
        )}
      </div>
      <div className="grid gap-4">
        <Choices
          name="when"
          legend="When do visitors see it?"
          options={days}
          value={day === null ? 'draft' : 'day'}
          onChange={(key) => change({ published_on: key === 'day' ? today : null })}
        />
        {day !== null && (
          <TextField
            label="Day"
            type="date"
            required
            className="max-w-60"
            value={day}
            onChange={(text) => change({ published_on: text })}
          />
        )}
        <p className="text-lg text-muted">{whatHappens(day, today)}</p>
      </div>
      <div>
        <Button type="button" look="outline" onClick={() => setIsPreviewing(true)}>
          See how it looks
        </Button>
      </div>
      {isPreviewing && (
        <StoryPreview story={values} project={building ?? null} onClose={() => setIsPreviewing(false)} />
      )}
    </PartForm>
  )
}

export function DeleteStory({ story }) {
  const { save, isSaving, problem } = useChange()
  const [isAsking, setIsAsking] = useState(false)
  return (
    <div className="mt-6">
      <button
        type="button"
        disabled={isSaving}
        onClick={() => setIsAsking(true)}
        className="min-h-12 font-semibold text-brick underline underline-offset-4"
      >
        Delete this story
      </button>
      <p role="alert" className="font-semibold text-brick empty:hidden">
        {problem}
      </p>
      {isAsking && (
        <ConfirmDialog
          title="Delete this story for good?"
          confirm="Delete for good"
          onConfirm={() => {
            setIsAsking(false)
            save('DELETE', `/news/${story.id}`)
          }}
          onClose={() => setIsAsking(false)}
        >
          <p>
            “{story.title}” cannot be brought back.
            {story.published_on && ' To only hide it, choose “Not yet” and save it instead.'}
          </p>
        </ConfirmDialog>
      )}
    </div>
  )
}
