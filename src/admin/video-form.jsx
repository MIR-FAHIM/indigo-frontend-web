import { useState } from 'react'
import { Button } from '../components/button.jsx'
import { TextField } from '../forms/text-field.jsx'
import { PictureChoice } from './fields.jsx'
import { BuildingChoice } from './photo-form.jsx'
import { useChange } from './use-change.js'

// Fields for a new video, or for one that is on the website already (`item`).
export function VideoForm({ projects, item, onDone, onCancel }) {
  const { save, isSaving, problem } = useChange(onDone)
  const [slug, setSlug] = useState(item?.project.slug ?? projects[0].slug)
  const [title, setTitle] = useState(item?.title ?? '')
  const [link, setLink] = useState(item ? `https://youtu.be/${item.youtube_id}` : '')
  const [imageId, setImageId] = useState(item?.image_id ?? null)
  const { pictures } = projects.find((project) => project.slug === slug)

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        const fields = { title, link, image_id: imageId }
        if (item) save('PATCH', `/media/${item.id}`, fields)
        else save('POST', '/media/videos', { ...fields, project: slug })
      }}
    >
      <fieldset disabled={isSaving} className="grid min-w-0 gap-7">
        {!item && (
          <BuildingChoice
            projects={projects}
            value={slug}
            onChange={(next) => {
              setSlug(next)
              setImageId(null)
            }}
          />
        )}
        <TextField
          label="YouTube link"
          hint="Put the video on your YouTube channel first. There, press Share and copy the link."
          type="url"
          required
          maxLength={300}
          placeholder="https://youtu.be/…"
          value={link}
          onChange={setLink}
        />
        <TextField
          label="Title"
          required
          maxLength={120}
          placeholder="A walk through floor 3"
          value={title}
          onChange={setTitle}
        />
        <PictureChoice
          legend="Picture before it plays"
          pictures={pictures}
          value={imageId}
          none="Main picture"
          onChange={setImageId}
        />
        <div className="flex flex-wrap items-center gap-3">
          <Button type="submit">{item ? 'Save' : 'Put on the website'}</Button>
          <Button type="button" look="outline" onClick={onCancel}>
            Cancel
          </Button>
          <p role="alert" className="font-semibold text-brick empty:hidden">
            {problem}
          </p>
        </div>
      </fieldset>
    </form>
  )
}
