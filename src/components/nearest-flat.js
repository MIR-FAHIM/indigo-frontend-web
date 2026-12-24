// The available flat nearest to a floor, looking up before down.
function nearestAvailable(flats, floor) {
  return flats
    .filter((flat) => flat.status === 'available' && flat.floor !== floor)
    .sort((a, b) => Math.abs(a.floor - floor) - Math.abs(b.floor - floor) || b.floor - a.floor)[0]
}

// When a building has nothing else left, suggest a flat in another one.
export function nextBest(projects, project, floor) {
  for (const option of [project, ...projects.filter((item) => item !== project)]) {
    const flat = nearestAvailable(option.flats, option === project ? floor : 0)
    if (flat) return { project: option, flat }
  }
  return null
}

export function startingFloor({ flats }) {
  return (nearestAvailable(flats, 0) ?? flats[0]).floor
}
