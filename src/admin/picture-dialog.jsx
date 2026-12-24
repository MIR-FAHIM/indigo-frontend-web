import { useEffect, useId, useRef, useState } from 'react'
import { useFetcher } from 'react-router'
import { Button } from '../components/button.jsx'
import { Icon } from '../components/icon.jsx'
import { Picture } from '../components/picture.jsx'
import { TextField } from '../forms/text-field.jsx'

const action =
  'inline-flex min-h-12 items-center gap-2 rounded-sm border border-indigo/35 px-4 pt-0.5 font-semibold text-indigo transition-colors enabled:hover:border-indigo enabled:hover:bg-sky disabled:opacity-40'

// One picture of a building, with everything that can be done to it.
export function PictureDialog({ project, picture, onClose }) {
  const { slug, cover_image_id: coverId, gallery_ids: gallery, floor_picture_id: floorsId, is_published: isPublished } = project
  const { submit, state, data } = useFetcher()
  const dialog = useRef(null)
  const titleId = useId()
  const [words, setWords] = useState(picture.alt)
  const [isRemoving, setIsRemoving] = useState(false)
  useEffect(() => dialog.current.showModal(), [])

  const isBusy = state !== 'idle'
  const isCover = picture.id === coverId
  const place = gallery.indexOf(picture.id)
  const pictures = `/projects/${slug}/pictures`
  const save = (method, path, body) => submit({ method, path, body }, { method: 'post', encType: 'application/json' })
  const isDescribed = words.trim() !== '' && words.trim() !== picture.alt

  function move(step) {
    const ids = [...gallery]
    ids.splice(place + step, 0, ...ids.splice(place, 1))
    save('PUT', pictures, { ids })
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto max-h-[calc(100dvh-1.5rem)] w-[min(calc(100vw-1.5rem),52rem)] overflow-y-auto rounded-sm bg-white p-0 text-ink backdrop:bg-night/70"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white py-1 pr-1 pl-5">
        <h2 id={titleId} className="pt-0.5 text-lg font-semibold">
          {isCover ? 'Main picture' : `Picture ${place + 1} of ${gallery.length}`}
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
      <div className="grid gap-6 p-5 sm:grid-cols-2">
        <Picture image={picture} fit="contain" sizes="(min-width: 640px) 24rem, 90vw" className="max-h-[44dvh] w-full bg-sky sm:max-h-[70dvh]" />
        <div className="grid content-start gap-6">
          <form
            onSubmit={(event) => {
              event.preventDefault()
              save('PATCH', `/pictures/${picture.id}`, { alt: words.trim() })
            }}
          >
            <TextField
              label="What is in it?"
              hint="Shown under the picture, read aloud to blind visitors, and used by Google."
              long
              required
              maxLength={200}
              value={words}
              onChange={setWords}
            />
            <Button type="submit" className="mt-3" disabled={isBusy || !isDescribed}>
              Save the words
            </Button>
          </form>
          {!isCover && (
            <div className="flex flex-wrap gap-2.5">
              <button type="button" className={action} disabled={isBusy || place === 0} onClick={() => move(-1)}>
                <Icon name="back" className="-mt-0.5 size-5" />
                Earlier
              </button>
              <button type="button" className={action} disabled={isBusy || place === gallery.length - 1} onClick={() => move(1)}>
                Later
                <Icon name="arrow" className="-mt-0.5 size-5" />
              </button>
              <button
                type="button"
                className={action}
                disabled={isBusy}
                onClick={() => save('PUT', `/projects/${slug}/cover/${picture.id}`)}
              >
                Make it the main picture
              </button>
            </div>
          )}
          {isCover && isPublished && (
            <p className="leading-snug text-muted">
              To use another main picture, open that one and make it the main picture. This one then takes its place.
            </p>
          )}
          {!(isCover && isPublished) && (
            <div>
              {isRemoving ? (
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button type="button" disabled={isBusy} onClick={() => save('DELETE', `${pictures}/${picture.id}`)}>
                    Yes, remove it
                  </Button>
                  <button type="button" className={action} onClick={() => setIsRemoving(false)}>
                    Keep it
                  </button>
                  {picture.id === floorsId && (
                    <p className="w-full leading-snug text-muted">It stays as the picture to tap a floor in.</p>
                  )}
                </div>
              ) : (
                <button type="button" className={action} disabled={isBusy} onClick={() => setIsRemoving(true)}>
                  Remove from the website
                </button>
              )}
            </div>
          )}
          <p aria-live="polite" className={data?.problem && !isBusy ? 'font-semibold text-brick' : 'text-muted'}>
            {isBusy ? 'Saving…' : (data?.problem ?? (data && 'Saved.'))}
          </p>
        </div>
      </div>
    </dialog>
  )
}
