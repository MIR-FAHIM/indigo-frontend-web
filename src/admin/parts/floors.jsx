import { cornersOf, outlineFloors } from '../../config/floor-outlines.js'
import { TextField } from '../../forms/text-field.jsx'
import { toNumber, toText } from '../field-values.js'
import { PictureChoice, Stepper } from '../fields.jsx'
import { FloorMarker } from '../floor-marker.jsx'
import { PartForm } from '../part-form.jsx'
import { useDraft } from '../use-draft.js'

// Somewhere to start from in a new picture.
const middle = {
  corner: { bottom: [55, 82], top: [55, 22] },
  left: { bottom: [25, 80], top: [25, 32] },
  right: { bottom: [80, 80], top: [80, 34] },
}

function savedCorners({ flats, floor_picture_id: picture }) {
  const isMarked = picture && flats.length > 0 && flats.every(({ outline }) => outline)
  return isMarked ? cornersOf(flats.map(({ outline }) => outline)) : middle
}

export function Floors({ project }) {
  const draft = useDraft({
    floors: project.floors,
    size: toText(project.flat_size_sqft),
    pictureId: project.floor_picture_id,
    corners: savedCorners(project),
  })
  const { values, change } = draft
  const { floors, size, pictureId, corners } = values
  const picture = project.pictures.find(({ id }) => id === pictureId)

  const pickPicture = (id) =>
    change({ pictureId: id, corners: id === project.floor_picture_id ? savedCorners(project) : middle })

  function save() {
    draft.save('PUT', `/projects/${project.slug}/floors`, {
      floors,
      flat_size_sqft: toNumber(size),
      floor_picture_id: pictureId,
      outlines: picture ? outlineFloors(corners, floors) : null,
    })
  }

  return (
    <PartForm draft={draft} isPublished={project.is_published} onSave={save}>
      <Stepper
        label="Floors with a flat"
        hint="One flat on each floor. New floors start as available. The ground floor is extra."
        value={floors}
        min={1}
        max={30}
        onChange={(next) => change({ floors: next })}
      />
      <TextField
        label="Size of each flat, in sq ft"
        className="max-w-xs"
        inputMode="numeric"
        pattern="\d+"
        title="A number"
        required
        maxLength={5}
        value={size}
        onChange={(text) => change({ size: text })}
      />
      {project.pictures.length > 0 ? (
        <PictureChoice
          legend="Picture to tap a floor in"
          hint="Best is one from the street, with the whole building and two of its sides."
          pictures={project.pictures}
          value={pictureId}
          onChange={pickPicture}
        />
      ) : (
        <p className="text-lg">Add a picture of the building first, under Pictures.</p>
      )}
      {picture && (
        <div>
          <h3 className="text-xl font-semibold">Mark the floors</h3>
          <p className="mb-3 max-w-xl leading-snug text-muted">
            Put the two green dots on the corner nearest to you: at the bottom of floor 1, and at the top of the highest
            flat. Put the red dots on the far ends. If you see only one side, put the dots of the other side on the green
            ones.
          </p>
          <FloorMarker picture={picture} floors={floors} corners={corners} onChange={(next) => change({ corners: next })} />
        </div>
      )}
    </PartForm>
  )
}
