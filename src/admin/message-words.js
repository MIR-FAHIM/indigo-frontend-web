import { visitTimes } from '../config/contact-options.js'
import { longDate } from '../config/dates.js'
import { plotSize } from '../config/land-options.js'

export const messageKinds = { land: 'Land', flat: 'Flat', visit: 'Visit', other: 'Question' }

export const messageStatuses = [
  { key: 'new', label: 'New' },
  { key: 'called', label: 'Called' },
  { key: 'done', label: 'Done' },
]

const join = (parts) => parts.filter(Boolean).join(', ')

const summaries = {
  land: ({ katha, sector, block, elsewhere }) =>
    join([katha && plotSize(katha).words, elsewhere || join([sector && `Sector ${sector}`, block && `Block ${block}`])]),
  flat: ({ building }) => (building ? `Wants a flat in ${building}` : 'Wants to buy a flat'),
  visit: ({ building, day, time }) =>
    join([
      building ? `Wants to visit ${building}` : 'Wants to visit a building',
      longDate(day),
      visitTimes.find(({ key }) => key === time)?.label.toLowerCase(),
    ]),
  other: ({ question }) => question,
}

// What a message is about, in one line.
export const summary = ({ kind, details, text }) => summaries[kind](details) || text
