import { BuildingDrawing } from '../components/building-drawing.jsx'
import { Picture } from '../components/picture.jsx'

// The project's photo, or a drawing of it while there is no photo.
export function ProjectVisual({ project, sizes, priority, drawingClassName = '', pictureClassName = '' }) {
  const { cover_image: cover, floors, name, status } = project
  if (cover) return <Picture image={cover} sizes={sizes} priority={priority} className={pictureClassName} />
  const planned = status === 'planned'
  return (
    <BuildingDrawing
      floors={floors}
      look={planned ? 'plan' : 'night'}
      features={planned ? ['roof_garden', 'solar_panels'] : []}
      lit
      label={`Drawing of ${name}`}
      className={drawingClassName}
    />
  )
}
