// The steps of a building: 0 on paper, 1 the ground floor, then one for every home, and the last with its roof.
export const lastStep = ({ floors }) => floors + 2
export function stepToday({ floors, construction_progress: { floors_built: built } }) {
  return built === null ? 0 : Math.min(built, floors) + 1
}

// How high the building stands at a step, as the left, middle and right point of a line across the picture.
// The floors are drawn in the admin panel: six corners each, the upper three first.
export function heightLine({ flats, ...project }, step) {
  const corners = (floor) => flats.find((flat) => flat.floor === floor).outline
  const [left, middle, right, lowRight, lowMiddle, lowLeft] = corners(Math.min(Math.max(step - 1, 1), project.floors))
  if (step === 0) return [lowLeft, lowMiddle, lowRight].map(([x]) => [x, 100])
  if (step === 1) return [lowLeft, lowMiddle, lowRight]
  if (step === lastStep(project)) return [left, middle, right].map(([x]) => [x, 0])
  return [left, middle, right]
}

export function words(project, step) {
  if (step === 0) return 'On paper'
  if (step === 1) return 'Ground floor'
  if (step === lastStep(project)) return 'Finished'
  return `Floor ${step - 1} is up`
}

// Whether we know how high a building is, and where its floors are in the picture.
export function canGrow({ floors, flats, floor_picture: picture, construction_progress: progress }) {
  const isDrawn = (floor) => flats.some((flat) => flat.floor === floor && flat.outline?.length === 6)
  return Boolean(picture && progress && floors > 0) && Array.from({ length: floors }, (_, index) => index + 1).every(isDrawn)
}
