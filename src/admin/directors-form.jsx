import { useState } from 'react'
import { TextField } from '../forms/text-field.jsx'
import { ListEditor } from './list-editor.jsx'
import { withKeys } from './list-keys.js'
import { PartForm } from './part-form.jsx'
import { PictureField } from './picture-field.jsx'
import { useDraft } from './use-draft.js'

// The people on the About page, in its order.
export function DirectorsForm({ directors }) {
  const draft = useDraft(() => ({ directors: withKeys(directors) }))
  const [sending, setSending] = useState(0)

  function save() {
    const list = draft.values.directors.map(({ name, role, photo }) => ({ name, role, image_id: photo?.id ?? null }))
    draft.save(
      'PUT',
      '/directors',
      { directors: list },
      sending > 0 ? 'A photo is still on its way. Save again in a moment.' : undefined,
    )
  }

  return (
    <PartForm draft={draft} isPublished onSave={save}>
      <ListEditor
        items={draft.values.directors}
        onChange={(next) => draft.change({ directors: next })}
        blank={{ name: '', role: '', photo: null }}
        noun="director"
        max={12}
        empty="Nobody yet. While this list is empty, its section stays off the About page."
      >
        {({ name, role, photo }, change) => (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <TextField label="Name" required maxLength={80} value={name} onChange={(text) => change({ name: text })} />
              <TextField
                label="Role"
                placeholder="Director"
                required
                maxLength={80}
                value={role}
                onChange={(text) => change({ role: text })}
              />
            </div>
            <PictureField
              label="Photo"
              value={photo}
              name={name || 'Director'}
              shape="aspect-5/6 w-24"
              onChange={(picture) => change({ photo: picture })}
              setSending={setSending}
            />
          </>
        )}
      </ListEditor>
    </PartForm>
  )
}
