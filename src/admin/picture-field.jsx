import { useEffect, useRef, useState } from 'react'
import { Picture } from '../components/picture.jsx'
import { uploadPicture } from './client.js'
import { PictureError, pictureForm } from './shrink-picture.js'
import { FileButton } from './upload-list.jsx'

const upload = async (file, alt) => uploadPicture(await pictureForm(file, { alt }))

// One picture inside a form. It is sent as soon as it is picked, and shows on the website once the
// form is saved. `setSending` counts the pictures on their way, so that the form can wait for them.
export function PictureField({ label, value, name, shape, onChange, setSending }) {
  const [sent, setSent] = useState(null) // the picture on its way: { preview, problem }
  const change = useRef(null)

  // The form may have changed by the time the picture arrives, or this field may be gone.
  useEffect(() => {
    change.current = onChange
    return () => {
      change.current = null
    }
  })

  async function send(file) {
    const preview = URL.createObjectURL(file)
    setSent({ preview, problem: null })
    setSending((count) => count + 1)
    const { picture, problem } = await upload(file, name).catch((error) => ({
      problem: error instanceof PictureError ? error.message : 'Not sent. Try again.',
    }))
    URL.revokeObjectURL(preview)
    setSending((count) => count - 1)
    setSent(problem ? { preview: null, problem } : null)
    if (picture) change.current?.(picture)
  }

  const isSending = Boolean(sent?.preview)
  return (
    <fieldset className="min-w-0">
      <legend className="text-xl font-semibold">{label}</legend>
      <div className="mt-2 flex items-center gap-5">
        {(isSending || value) && (
          <div className={`shrink-0 overflow-hidden rounded-sm bg-sky ${shape}`}>
            {isSending ? (
              <img src={sent.preview} alt="" className="size-full object-cover motion-safe:animate-pulse" />
            ) : (
              <Picture image={value} sizes="10rem" className="size-full" />
            )}
          </div>
        )}
        <div className="grid justify-items-start gap-1">
          {isSending ? (
            <p className="font-semibold">Sending the picture…</p>
          ) : (
            <FileButton look="outline" icon={value ? null : 'plus'} multiple={false} onPick={([file]) => send(file)}>
              {value ? 'Change it' : 'Upload a picture'}
            </FileButton>
          )}
          {value && !isSending && (
            <button
              type="button"
              onClick={() => onChange(null)}
              className="min-h-11 font-semibold text-indigo underline underline-offset-4"
            >
              Take it out
            </button>
          )}
        </div>
      </div>
      <p role="alert" className="mt-2 font-semibold text-brick empty:hidden">
        {sent?.problem}
      </p>
    </fieldset>
  )
}
