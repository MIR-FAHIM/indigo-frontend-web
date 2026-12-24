// Works out where each floor sits in a building picture, from six points on its two walls:
//   corner  the near corner of the building
//   left    the far end of the left wall
//   right   the far end of the right wall
// Each has a `bottom` (the bottom of floor 1) and a `top` (the top of the highest flat), as
// [x, y] percentages of the picture. Perspective does the rest.

// Maps a flat wall (across 0-1, up 0-1) onto its four corners in the picture.
function wall(near, far) {
  const isHidden = Math.abs(near.bottom[0] - far.bottom[0]) < 1 && Math.abs(near.top[0] - far.top[0]) < 1
  if (isHidden) return (_, up) => [0, 1].map((i) => near.bottom[i] + (near.top[i] - near.bottom[i]) * up)

  const [a, b, c, d] = [near.bottom, far.bottom, far.top, near.top]
  const [sx, sy] = [0, 1].map((i) => a[i] - b[i] + c[i] - d[i])
  const [dx1, dy1] = [0, 1].map((i) => b[i] - c[i])
  const [dx2, dy2] = [0, 1].map((i) => d[i] - c[i])
  const det = dx1 * dy2 - dx2 * dy1
  const g = (sx * dy2 - dx2 * sy) / det
  const h = (dx1 * sy - sx * dy1) / det
  return (across, up) =>
    [0, 1].map(
      (i) =>
        ((b[i] - a[i] + g * b[i]) * across + (d[i] - a[i] + h * d[i]) * up + a[i]) / (g * across + h * up + 1),
    )
}

const tidy = (point) => point.map((value) => Number(Math.min(100, Math.max(0, value)).toFixed(2)))

// One outline of six points for each floor, from floor 1 up.
export function outlineFloors({ corner, left, right }, floors) {
  const leftWall = wall(corner, left)
  const rightWall = wall(corner, right)
  return Array.from({ length: floors }, (_, index) => {
    const bottom = index / floors
    const top = (index + 1) / floors
    return [
      leftWall(1, bottom),
      leftWall(0, bottom),
      rightWall(1, bottom),
      rightWall(1, top),
      leftWall(0, top),
      leftWall(1, top),
    ].map(tidy)
  })
}

// The six points back from the outlines, to move them again.
export function cornersOf(outlines) {
  const lowest = outlines[0]
  const highest = outlines.at(-1)
  return {
    corner: { bottom: lowest[1], top: highest[4] },
    left: { bottom: lowest[0], top: highest[5] },
    right: { bottom: lowest[2], top: highest[3] },
  }
}
