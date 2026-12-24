import { useEffect, useRef } from 'react'
import { StoryArticle } from '../media/story-article.jsx'

// The story as visitors will read it, before anything is saved. Its links do nothing here.
export function StoryPreview({ story, project, onClose }) {
  const dialog = useRef(null)
  useEffect(() => dialog.current.showModal(), [])
  const body = story.body.trim().split(/\n\s*\n/)

  return (
    <dialog
      ref={dialog}
      aria-label="Preview"
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-white p-0 text-ink"
    >
      <div className="sticky top-0 z-20 flex min-h-14 items-center justify-between gap-4 bg-leaf px-5 text-night">
        <p className="pt-0.5 leading-tight font-semibold">Preview. Only you see this.</p>
        <button
          type="button"
          onClick={() => dialog.current.close()}
          className="shrink-0 py-3 font-semibold underline underline-offset-4"
        >
          Back to writing
        </button>
      </div>
      <div inert>
        <StoryArticle story={{ ...story, title: story.title || 'No title yet', body }} project={project} />
      </div>
    </dialog>
  )
}
