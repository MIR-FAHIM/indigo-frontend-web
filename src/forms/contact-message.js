import { visitTimes } from '../config/contact-options.js'
import { checkPerson, introduce } from './person.js'

function describeVisit({ building, day, time }) {
  const date =
    day &&
    `on ${new Date(`${day}T00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}`
  const { words } = visitTimes.find(({ key }) => key === time)
  const visit = ['I would like to visit', building || 'one of your buildings', date].filter(Boolean).join(' ')
  return [visit, words].filter(Boolean).join(date ? ', ' : ' ')
}

const openings = {
  flat: ({ building }) => (building ? `I would like to buy a flat in ${building}.` : 'I am looking for a flat.'),
  visit: (enquiry) => `${describeVisit(enquiry)}.`,
  other: () => '',
}

function contactText(enquiry) {
  const { topic, text, person } = enquiry
  const phone = person.phone.trim()
  return [
    [introduce(person), openings[topic](enquiry)].filter(Boolean).join(' '),
    text.trim(),
    phone && `Phone: ${phone}`,
  ]
    .filter(Boolean)
    .join('\n\n')
}

// The message for WhatsApp, and the same answers one by one for the database.
export function contactMessage(enquiry) {
  const { topic, building, day, time, text: question, person } = enquiry
  const answers = { flat: { building }, visit: { building, day, time }, other: {} }
  return { kind: topic, person, text: contactText(enquiry), details: { ...answers[topic], question } }
}

export function checkContact({ topic, text, person }) {
  const errors = {}
  if (topic === 'other' && !text.trim()) errors.text = 'Write your question here.'
  return { ...errors, ...checkPerson(person) }
}
