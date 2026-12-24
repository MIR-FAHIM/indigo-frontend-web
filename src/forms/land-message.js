import { landRoles, plotSize, roadWidths } from '../config/land-options.js'
import { checkPerson, introduce } from './person.js'

const list = new Intl.ListFormat('en-GB')

const touches = (sides, pair) => pair.some((side) => sides.includes(side))

function describeRoads({ sides, width }) {
  const size = width === 'unknown' ? '' : roadWidths.find(({ key }) => key === width).label.toLowerCase()
  if (sides.length === 0) return size
  const isCorner = sides.length === 2 && touches(sides, ['north', 'south']) && touches(sides, ['east', 'west'])
  const where = `on the ${list.format(sides)} side${sides.length > 1 ? 's' : ''}${isCorner ? ' (corner plot)' : ''}`
  if (!size) return where
  return sides.length > 1 ? `${where}, the widest is ${size}` : `${size}, ${where}`
}

function describePlace({ area, plate, elsewhere }) {
  if (area === 'elsewhere') return elsewhere.trim()
  const parts = [
    ['Plot', plate.plot],
    ['Road', plate.road],
    ['Block', plate.block],
    ['Sector', plate.sector],
  ]
  const filled = parts.filter(([, text]) => text.trim()).map(([name, text]) => `${name} ${text.trim()}`)
  return [...filled, 'Uttara'].join(', ')
}

function landText(land) {
  const { katha, role, note, person } = land
  const size = plotSize(katha)
  const details = [
    ['Size', `${size.words} (${size.sqft})`],
    ['Road', describeRoads(land)],
    ['Place', describePlace(land)],
    ['Note', note.trim()],
    ['Phone', person.phone.trim()],
  ]
  return [
    `${introduce(person)} ${landRoles.find(({ key }) => key === role).opening} and would like to talk about building on it.`,
    details
      .filter(([, text]) => text)
      .map(([name, text]) => `${name}: ${text}`)
      .join('\n'),
  ].join('\n\n')
}

// The message for WhatsApp, and the same answers one by one for the database.
export function landMessage(land) {
  const { katha, sides, width, area, plate, elsewhere, role, note, person } = land
  const place = area === 'elsewhere' ? { elsewhere } : plate
  return {
    kind: 'land',
    person,
    text: landText(land),
    details: { katha, sides, road_width: width, ...place, role, note },
  }
}

export function checkLand({ area, plate, elsewhere, person }) {
  const errors = {}
  if (area === 'uttara' && !plate.sector.trim()) errors.sector = 'Write the sector, so we can find your plot.'
  if (area === 'elsewhere' && !elsewhere.trim()) errors.elsewhere = 'Write the area, so we can find your plot.'
  return { ...errors, ...checkPerson(person) }
}
