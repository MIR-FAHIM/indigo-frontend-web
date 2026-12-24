// Draws public/images/uttara-map.svg from OpenStreetMap data, and uttara-map-night.svg for the
// model on the Projects page. Run: npm run map
// Pass saved Overpass JSON files as arguments to skip the download.
// Map data © OpenStreetMap contributors, ODbL; the site shows this credit.
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { mapHeight, mapWidth, toMap } from '../src/config/uttara-map.js'

const query = `[out:json][timeout:60][bbox:23.838,90.347,23.886,90.409];
(way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street)$"];
way["railway"~"^(rail|subway)$"];way["aeroway"="runway"];way["leisure"="park"];
nwr["natural"="water"];way["waterway"="canal"];);out geom;`

async function loadElements(files) {
  if (files.length > 0) {
    const saved = await Promise.all(files.map(async (file) => JSON.parse(await readFile(file, 'utf8')).elements))
    return saved.flat()
  }
  const response = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    headers: { 'User-Agent': 'map-build-script' },
    body: new URLSearchParams({ data: query }),
  })
  if (!response.ok) throw new Error(`OpenStreetMap is busy (HTTP ${response.status}). Try again in a minute.`)
  return (await response.json()).elements
}

const project = ({ lat, lon }) => {
  const { x, y } = toMap({ lat, lng: lon })
  return [x * mapWidth, y * mapHeight]
}

// Douglas-Peucker: drop points that do not change the shape.
function simplify(points, tolerance = 0.9) {
  if (points.length < 3) return points
  const [[ax, ay], [bx, by]] = [points[0], points.at(-1)]
  const length = Math.hypot(bx - ax, by - ay)
  let [farthest, index] = [0, 0]
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i]
    const distance = length
      ? Math.abs((bx - ax) * (ay - py) - (ax - px) * (by - ay)) / length
      : Math.hypot(px - ax, py - ay)
    if (distance > farthest) [farthest, index] = [distance, i]
  }
  if (farthest <= tolerance) return [points[0], points.at(-1)]
  return [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(points.slice(index), tolerance)]
}

const margin = 20
const touchesMap = (points) => {
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)]
  return (
    Math.max(...xs) > -margin && Math.min(...xs) < mapWidth + margin &&
    Math.max(...ys) > -margin && Math.min(...ys) < mapHeight + margin
  )
}

function toPath(geometry, closed = false) {
  const points = geometry.map(project)
  if (points.length < 2 || !touchesMap(points)) return ''
  const rounded = simplify(points).map((point) => point.map(Math.round))
  if (closed && rounded.length < 4) return ''
  let [px, py] = rounded[0]
  let d = `M${px} ${py}l`
  d += rounded
    .slice(1)
    .map(([x, y]) => {
      const step = `${x - px} ${y - py}`
      ;[px, py] = [x, y]
      return step
    })
    .join(' ')
  return closed ? `${d}z` : d
}

// A lake or river can be stored as many separate edges; join them into rings.
function rings(relation) {
  const edges = relation.members.filter((m) => m.type === 'way' && m.geometry && m.role !== 'inner').map((m) => m.geometry)
  const same = (a, b) => a.lat === b.lat && a.lon === b.lon
  const done = []
  while (edges.length > 0) {
    let ring = edges.shift()
    for (let i = 0; i < edges.length && !same(ring[0], ring.at(-1)); ) {
      const edge = edges[i]
      const next = same(edge[0], ring.at(-1)) ? edge : same(edge.at(-1), ring.at(-1)) ? edge.toReversed() : null
      if (next) {
        ring = [...ring, ...next.slice(1)]
        edges.splice(i, 1)
        i = 0
      } else i++
    }
    done.push(ring)
  }
  return done
}

const layers = { park: '', water: '', canal: '', runway: '', small: '', medium: '', large: '', trunk: '', rail: '', metro: '' }
const roads = { tertiary: 'medium', secondary: 'large', primary: 'large', trunk: 'trunk', motorway: 'trunk' }
const minor = new Set(['residential', 'unclassified', 'living_street'])
const seen = new Set()

for (const element of await loadElements(process.argv.slice(2))) {
  const id = element.type + element.id
  const { highway, railway, service, natural, waterway, aeroway, leisure } = element.tags ?? {}
  if (seen.has(id)) continue
  seen.add(id)
  if (element.type === 'relation') {
    if (natural === 'water') layers.water += rings(element).map((ring) => toPath(ring, true)).join('')
  } else if (element.geometry) {
    if (natural === 'water') layers.water += toPath(element.geometry, true)
    else if (leisure === 'park') layers.park += toPath(element.geometry, true)
    else if (waterway === 'canal') layers.canal += toPath(element.geometry)
    else if (aeroway === 'runway') layers.runway += toPath(element.geometry)
    else if (railway === 'subway' && !service) layers.metro += toPath(element.geometry)
    else if (railway === 'rail') layers.rail += toPath(element.geometry)
    else if (roads[highway]) layers[roads[highway]] += toPath(element.geometry)
    else if (minor.has(highway)) layers.small += toPath(element.geometry)
  }
}

// The same map after dark: ground, parks, water, runway, lanes, roads, railway, metro line.
const nightColours = {
  '#dfe5f4': '#1d2560',
  '#cfdf8d': '#3f5a1c',
  '#a9bbe8': '#0e1338',
  '#c3cce4': '#333d80',
  '#f4f6fc': '#303a82',
  '#ffffff': '#4a56a8',
  '#8d98c2': '#46508c',
  '#38449c': '#f6e9ae',
}

const line = (d, colour, width, extra = '') => `<path d="${d}" stroke="${colour}" stroke-width="${width}"${extra}/>`
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${mapWidth} ${mapHeight}" width="${mapWidth}" height="${mapHeight}">
<!-- Map data © OpenStreetMap contributors -->
<rect width="100%" height="100%" fill="#dfe5f4"/>
<path d="${layers.park}" fill="#cfdf8d"/>
<path d="${layers.water}" fill="#a9bbe8"/>
<g fill="none" stroke-linejoin="round" stroke-linecap="round">
${line(layers.canal, '#a9bbe8', 4)}
${line(layers.runway, '#c3ccE4'.toLowerCase(), 22, ' stroke-linecap="butt"')}
${line(layers.small, '#f4f6fc', 2.4)}
${line(layers.medium, '#ffffff', 5)}
${line(layers.large, '#ffffff', 8)}
${line(layers.trunk, '#ffffff', 11)}
${line(layers.rail, '#8d98c2', 2, ' stroke-dasharray="7 5"')}
${line(layers.metro, '#38449c', 4)}
</g>
</svg>
`
const images = path.resolve(import.meta.dirname, '../public/images')
await writeFile(path.join(images, 'uttara-map.svg'), svg)
const night = svg.replace(/#[0-9a-f]{6}/g, (colour) => nightColours[colour])
await writeFile(path.join(images, 'uttara-map-night.svg'), night)
console.log(`Drew the map: ${Math.round(svg.length / 1024)} KB, ${mapWidth}x${mapHeight}`)
