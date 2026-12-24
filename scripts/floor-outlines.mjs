// Works out where each floor of our first buildings sits in its picture, for src/sample-data.
// For a new building, the admin panel does this on screen.
// Run: npm run floors
//
// To add a building, measure six points in its picture, in pixels of the original:
// the bottom of floor 1 and the top of the highest flat, at the near corner of the
// building and at the far end of the left and right walls. Perspective does the rest.
import { writeFile } from 'node:fs/promises'
import path from 'node:path'
import { outlineFloors } from '../src/config/floor-outlines.js'

const buildings = {
  'indigo-delera': {
    picture: { width: 1066, height: 1600 },
    floors: 7,
    corner: { bottom: [671, 1209], top: [668, 317] },
    left: { bottom: [437, 1172], top: [437, 370] },
    right: { bottom: [862, 1117], top: [865, 490] },
  },
  'indigo-hanora': {
    picture: { width: 853, height: 1280 },
    floors: 8,
    corner: { bottom: [411, 1055], top: [411, 262] },
    left: { bottom: [180, 1087], top: [188, 519] },
    right: { bottom: [596, 1064], top: [598, 354] },
  },
  'indigo-sofiyaa': {
    picture: { width: 1066, height: 1600 },
    floors: 6,
    corner: { bottom: [557, 1312], top: [566, 385] },
    left: { bottom: [274, 1336], top: [297, 530] },
    right: { bottom: [890, 1373], top: [866, 784] },
  },
}

const toPercent = ({ picture, corner, left, right }) => {
  const scale = ([x, y]) => [(x / picture.width) * 100, (y / picture.height) * 100]
  const both = ({ bottom, top }) => ({ bottom: scale(bottom), top: scale(top) })
  return { corner: both(corner), left: both(left), right: both(right) }
}

const result = Object.fromEntries(Object.entries(buildings).map(([slug, building]) => [slug, outlineFloors(toPercent(building), building.floors)]))
const lines = Object.entries(result).map(
  ([slug, floors]) => `  "${slug}": [\n${floors.map((points) => `    ${JSON.stringify(points)}`).join(',\n')}\n  ]`,
)
await writeFile(
  path.resolve(import.meta.dirname, '../src/sample-data/floor-outlines.json'),
  `{\n${lines.join(',\n')}\n}\n`,
)
console.log(`Outlined ${Object.values(result).flat().length} floors`)
