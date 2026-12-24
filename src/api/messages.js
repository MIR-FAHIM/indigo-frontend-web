import { apiPost, usesSampleData } from './client.js'

export const savesMessages = !usesSampleData

// Keeps a copy of a form message for the office. `kind` is land, flat, visit or other.
export function saveMessage({ kind, person, text, details }) {
  return apiPost('/messages', { kind, name: person.name, phone: person.phone, text, details })
}
