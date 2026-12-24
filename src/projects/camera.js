import { mapHeight, mapWidth, toMap } from '../config/uttara-map.js'

export const startTurn = -28

export function onMap(point) {
  const { x, y } = toMap(point)
  return [Math.round(x * mapWidth), Math.round(y * mapHeight)]
}

// The middle of everything that stands on the map.
export function middleOf(points) {
  const [xs, ys] = [points.map(([x]) => x), points.map(([, y]) => y)]
  return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2]
}

// How far a point lies to the right of another one, and how much nearer to the visitor, after a turn.
function seenFrom([x, y], [pointX, pointY], turn) {
  const [cos, sin] = [Math.cos((turn * Math.PI) / 180), Math.sin((turn * Math.PI) / 180)]
  const [right, down] = [pointX - x, pointY - y]
  return { right: right * cos - down * sin, nearer: right * sin + down * cos }
}

// The same view as `turn`, reached the shortest way.
export const shortestWay = (from, turn) => from + ((((turn - from + 180) % 360) + 360) % 360) - 180

// The view in which no neighbour stands far to the left, where the words are. Every quarter turn shows
// a building equally well.
export function turnFor(point, neighbours, from) {
  const leftmost = (turn) => Math.min(...neighbours.map((neighbour) => seenFrom(point, neighbour, turn).right))
  const views = [0, 90, 180, 270].map((quarter) => startTurn + quarter)
  return shortestWay(from, views.reduce((best, view) => (leftmost(view) > leftmost(best) ? view : best)))
}

// Whether a small name at a point can be read: no building stands behind or in front of it.
export function isFree(point, buildings, { turn, tilt, zoom }) {
  const [cos, sin] = [Math.cos((tilt * Math.PI) / 180), Math.sin((tilt * Math.PI) / 180)]
  return buildings.every(({ at, height }) => {
    const { right, nearer } = seenFrom(point, at, turn)
    const foot = nearer * cos + 30
    const top = nearer * cos - height * sin - 60 / zoom
    return Math.abs(right) > 60 + 90 / zoom || foot < -60 / zoom || top > 0
  })
}
