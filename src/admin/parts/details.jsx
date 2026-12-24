import { TextField } from '../../forms/text-field.jsx'
import { PictureChoice } from '../fields.jsx'
import { ListEditor } from '../list-editor.jsx'
import { withKeys, withoutKeys } from '../list-keys.js'
import { PartForm } from '../part-form.jsx'
import { SpotPicker } from '../spot-picker.jsx'
import { useDraft } from '../use-draft.js'

const middle = { x: 0.5, y: 0.5, zoom: 2 }

export function Details({ project }) {
  const { pictures } = project
  const draft = useDraft(() => ({
    items: withKeys(
      project.architecture_features.map(({ title, text, focus }, place) => ({
        title,
        text,
        image_id: project.feature_image_ids[place],
        focus,
      })),
    ),
  }))
  const { items } = draft.values
  const withPicture = items.filter(({ image_id: id }) => id !== null).length

  return (
    <PartForm
      draft={draft}
      isPublished={project.is_published}
      onSave={() => draft.save('PUT', `/projects/${project.slug}/features`, { features: withoutKeys(items) })}
    >
      <p className="max-w-2xl text-lg text-muted">
        What people should notice about the design. When every detail has a picture, the page moves in on each one.
      </p>
      <ListEditor
        items={items}
        onChange={(next) => draft.change({ items: next })}
        blank={{ title: '', text: '', image_id: null, focus: null }}
        noun="detail"
        max={12}
        empty="Nothing yet. While this list is empty, its section stays off the page."
      >
        {(item, change) => {
          const picture = pictures.find(({ id }) => id === item.image_id)
          return (
            <>
              <TextField label="Detail" required maxLength={120} value={item.title} onChange={(title) => change({ title })} />
              <TextField
                label="In a few words"
                long
                required
                maxLength={600}
                value={item.text}
                onChange={(text) => change({ text })}
              />
              {pictures.length > 0 && (
                <PictureChoice
                  legend="Picture"
                  pictures={pictures}
                  value={item.image_id}
                  none="No picture"
                  onChange={(id) => change({ image_id: id, focus: id && (item.focus ?? middle) })}
                />
              )}
              {picture && item.focus && (
                <SpotPicker picture={picture} focus={item.focus} onChange={(focus) => change({ focus })} />
              )}
            </>
          )
        }}
      </ListEditor>
      {withPicture > 0 && withPicture < items.length && (
        <p className="font-semibold text-brick">
          {items.length - withPicture === 1 ? 'One detail has' : `${items.length - withPicture} details have`} no picture,
          so the page shows a plain list for now.
        </p>
      )}
    </PartForm>
  )
}
