import { countAvailable } from '../config/project-status.js'
import { sunTimes } from '../config/sun.js'

const sun = (part) => ({
  show: ({ facing }) => (facing ? `${sunTimes(facing).includes(part) ? 'Yes' : 'No'}, faces ${facing.toLowerCase()}` : null),
  value: ({ facing }) => (facing ? Number(sunTimes(facing).includes(part)) : null),
})

// What can matter to a visitor. `value` is higher for a better fit and null when we do not know it, `show` is
// the fact on the board, and `words` go into the message.
const wishes = [
  { key: 'morning', label: 'Morning sun', words: 'morning sun', ...sun('morning') },
  { key: 'evening', label: 'Evening sun', words: 'evening sun', ...sun('evening') },
  {
    key: 'size',
    label: 'A larger flat',
    words: 'a larger flat',
    show: ({ flat_size_sqft: size }) => size && `${size.toLocaleString('en')} sq ft`,
    value: ({ flat_size_sqft: size }) => size,
  },
  {
    key: 'bathrooms',
    label: 'More bathrooms',
    words: 'more bathrooms',
    show: ({ bathrooms }) => bathrooms && `${bathrooms} bathrooms`,
    value: ({ bathrooms }) => bathrooms,
  },
  {
    key: 'neighbours',
    label: 'Fewer neighbours',
    words: 'fewer neighbours',
    show: ({ floors }) => `${floors} homes`,
    value: ({ floors }) => -floors,
  },
  {
    key: 'progress',
    label: 'Further along',
    words: 'a building that is further along',
    show: ({ floors, construction_progress: progress }) => progress && `${progress.floors_built ?? 0} of ${floors} floors up`,
    value: ({ floors, construction_progress: progress }) => progress && (progress.floors_built ?? 0) / floors,
  },
  {
    key: 'choice',
    label: 'More homes to choose from',
    words: 'more homes to choose from',
    show: ({ flats }) => `${countAvailable(flats)} available`,
    value: ({ flats }) => countAvailable(flats),
  },
]

// The wishes in which these buildings differ, each with its facts and the buildings that fit it best.
export function wishesFor(projects) {
  return wishes.flatMap((wish) => {
    const values = projects.map(wish.value)
    const best = Math.max(...values)
    if (values.includes(null) || values.every((value) => value === best)) return []
    const { key, label, words } = wish
    return [{ key, label, words, facts: projects.map(wish.show), fits: values.map((value) => value === best) }]
  })
}

// What all buildings have in common, as words.
export function sameEverywhere(projects) {
  const [first] = projects
  return ['bedrooms', 'bathrooms', 'balconies']
    .filter((key) => first[key] && projects.every((project) => project[key] === first[key]))
    .map((key) => `${first[key]} ${key}`)
}
