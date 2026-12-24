import { useEffect, useEffectEvent } from 'react'
import { useFetcher } from 'react-router'

// Sends single changes to the page's clientAction. `onSaved` runs after each one that is saved.
export function useChange(onSaved) {
  const { submit, state, data } = useFetcher()
  const isSaving = state !== 'idle'
  const finish = useEffectEvent(() => onSaved?.())

  useEffect(() => {
    if (!isSaving && data?.problem === null) finish()
  }, [isSaving, data])

  return {
    isSaving,
    problem: isSaving ? null : data?.problem,
    isSignedOut: !isSaving && data?.isSignedOut,
    save: (method, path, body) => submit({ method, path, body }, { method: 'post', encType: 'application/json' }),
  }
}
