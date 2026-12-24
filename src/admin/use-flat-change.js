import { useFetcher } from 'react-router'

// Saves a flat's status through the Flats page. `result` afterwards is { flatId, status, problem }.
export function useFlatChange(key) {
  const { submit, state, json, data } = useFetcher({ key })
  return {
    change: (flatId, was, status) =>
      submit({ flatId, was, status }, { method: 'patch', action: '/admin/flats', encType: 'application/json' }),
    saving: state === 'idle' ? null : json,
    result: state === 'idle' ? data : null,
  }
}
