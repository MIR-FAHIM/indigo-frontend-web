import { BuildingPicture } from '../components/building-picture.jsx'

// The building's picture, sized so that its floors are as tall as the list beside it.
// That puts every floor in the picture next to its own row.
export function FloorPhoto({ project, floor, onPick }) {
  const { width, height } = project.floor_picture
  const points = project.flats.flatMap(({ outline }) => outline)
  const xs = points.map(([x]) => x)
  const ys = points.map(([, y]) => y)
  const top = Math.min(...ys)
  const scale = 100 / (Math.max(...ys) - top)
  const middle = (Math.min(...xs) + Math.max(...xs)) / 2

  return (
    <div className="relative h-full overflow-hidden rounded-sm bg-night">
      <div
        className="absolute left-1/2"
        style={{
          height: `${scale * 100}%`,
          top: `${-top * scale}%`,
          aspectRatio: `${width} / ${height}`,
          transform: `translateX(-${middle}%)`,
        }}
      >
        <BuildingPicture project={project} floor={floor} onPick={onPick} />
      </div>
    </div>
  )
}
