import { useState } from 'react'
import { useFetcher } from 'react-router'

// The state of one form while somebody edits it. `start` is what is saved now.
export function useDraft(start) {
  const { submit, state, data } = useFetcher()
  const [values, setValues] = useState(start)
  const [saved, setSaved] = useState(() => JSON.stringify(values))
  const [sent, setSent] = useState(null)
  const [mistake, setMistake] = useState(null)
  const [answer, setAnswer] = useState(data)

  const isSaving = state !== 'idle'
  if (!isSaving && data !== answer) {
    setAnswer(data)
    if (data?.problem === null) setSaved(sent)
  }

  const now = JSON.stringify(values)
  const isChanged = now !== saved
  return {
    values,
    isSaving,
    isChanged,
    isSaved: !isSaving && !isChanged && data?.problem === null,
    isSignedOut: !isSaving && data?.isSignedOut,
    problem: mistake ?? (isSaving ? null : data?.problem),
    change(fields) {
      setMistake(null)
      setValues((current) => ({ ...current, ...fields }))
    },
    // `found` is a sentence about something the person has to put right first.
    save(method, path, body, found) {
      setMistake(found ?? null)
      if (found) return
      setSent(now)
      submit({ method, path, body }, { method: 'post', encType: 'application/json' })
    },
  }
}
