import { useEffect } from 'react'
import { useBlocker } from 'react-router'
import { ConfirmDialog } from './confirm-dialog.jsx'
import { countUnsaved } from './unsaved-work.js'

// Asks before unsaved work is left behind.
export function UnsavedGuard({ isChanged }) {
  const blocker = useBlocker(isChanged)

  useEffect(() => {
    if (!isChanged) return
    const warn = (event) => event.preventDefault()
    countUnsaved(1)
    window.addEventListener('beforeunload', warn)
    return () => {
      countUnsaved(-1)
      window.removeEventListener('beforeunload', warn)
    }
  }, [isChanged])

  if (blocker.state !== 'blocked') return null
  return (
    <ConfirmDialog
      title="Leave without saving?"
      confirm="Leave without saving"
      cancel="Stay here"
      onConfirm={() => blocker.proceed()}
      onClose={() => blocker.state === 'blocked' && blocker.reset()}
    >
      <p>What you changed on this page is not saved yet.</p>
    </ConfirmDialog>
  )
}
