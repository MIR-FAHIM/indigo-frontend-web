import { useEffect, useId, useRef } from 'react'
import { Button } from '../components/button.jsx'

// A question in the middle of the screen. Show it by rendering it; `onClose` should stop rendering it.
export function ConfirmDialog({ title, children, confirm, cancel = 'Cancel', onConfirm, onClose, canConfirm = true }) {
  const dialog = useRef(null)
  const titleId = useId()
  useEffect(() => dialog.current.showModal(), [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[min(calc(100vw-2.5rem),29rem)] rounded-sm bg-white p-6 text-ink backdrop:bg-night/60 sm:p-8"
    >
      <form
        onSubmit={(event) => {
          event.preventDefault()
          onConfirm()
        }}
      >
        <h2 id={titleId} className="display text-2xl text-indigo">
          {title}
        </h2>
        <div className="mt-3 grid gap-4">{children}</div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="submit" disabled={!canConfirm}>
            {confirm}
          </Button>
          <Button type="button" look="outline" onClick={() => dialog.current.close()}>
            {cancel}
          </Button>
        </div>
      </form>
    </dialog>
  )
}
