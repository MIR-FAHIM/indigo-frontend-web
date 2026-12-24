import { useEffect, useId, useRef, useState } from 'react'
import { Button } from '../components/button.jsx'
import { Icon } from '../components/icon.jsx'
import { Picture } from '../components/picture.jsx'
import { TextField } from '../forms/text-field.jsx'
import { DateField } from './photo-form.jsx'
import { useChange } from './use-change.js'
import { VideoForm } from './video-form.jsx'

function PhotoFields({ item, onSave, isSaving }) {
  const [title, setTitle] = useState(item.title)
  const [day, setDay] = useState(item.taken_on ?? '')
  const isChanged = title.trim() !== item.title || day !== item.taken_on
  return (
    <form
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault()
        onSave({ title, taken_on: day })
      }}
    >
      <Picture image={item.image} fit="contain" sizes="(min-width: 640px) 32rem, 90vw" className="max-h-[40dvh] w-full bg-sky" />
      <TextField label="What do we see?" required maxLength={120} value={title} onChange={setTitle} />
      <DateField value={day} onChange={setDay} />
      <Button type="submit" disabled={isSaving || !isChanged} className="justify-self-start">
        Save
      </Button>
    </form>
  )
}

// One site photo or video, to change or remove. Closes once a change is saved.
export function MediaDialog({ item, projects, onClose }) {
  const { save, isSaving, problem } = useChange(onClose)
  const dialog = useRef(null)
  const titleId = useId()
  const [isRemoving, setIsRemoving] = useState(false)
  useEffect(() => dialog.current.showModal(), [])

  const isVideo = item.kind === 'video'
  const path = `/media/${item.id}`

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(calc(100vw-1.5rem),36rem)] overflow-y-auto rounded-sm bg-white p-0 text-ink backdrop:bg-night/70"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white py-1 pr-1 pl-5">
        <h2 id={titleId} className="pt-0.5 text-lg font-semibold">
          {isVideo ? 'Video' : 'Site photo'} of {item.project.name}
        </h2>
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialog.current.close()}
          className="grid size-12 place-items-center rounded-sm text-indigo hover:bg-sky"
        >
          <Icon name="close" />
        </button>
      </div>
      <div className="p-5">
        {isVideo ? (
          <VideoForm item={item} projects={projects} onDone={onClose} onCancel={onClose} />
        ) : (
          <PhotoFields item={item} onSave={(fields) => save('PATCH', path, fields)} isSaving={isSaving} />
        )}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          {isRemoving ? (
            <>
              <Button disabled={isSaving} onClick={() => save('DELETE', path)}>
                Yes, remove it
              </Button>
              <Button look="outline" onClick={() => setIsRemoving(false)}>
                Keep it
              </Button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsRemoving(true)}
              className="min-h-12 font-semibold text-brick underline underline-offset-4"
            >
              Remove from the website
            </button>
          )}
          <p role="alert" className="font-semibold text-brick empty:hidden">
            {problem}
          </p>
        </div>
      </div>
    </dialog>
  )
}
