import { useState } from 'react'
import { officePoint } from '../../components/map-points.js'
import { UttaraMap } from '../../components/uttara-map.jsx'
import { toMap } from '../../config/uttara-map.js'
import { PlateFields } from '../../forms/plate-fields.jsx'
import { TextField } from '../../forms/text-field.jsx'
import { toText } from '../field-values.js'
import { PartForm } from '../part-form.jsx'
import { readPlace } from '../read-place.js'
import { useDraft } from '../use-draft.js'

const isOnMap = (place) => Object.values(toMap(place)).every((part) => part > 0 && part < 1)

function findProblem({ sector, road, plot, lat }) {
  if (!sector.trim() || !road.trim() || !plot.trim()) return 'Fill in the sector, the road and the plot.'
  if (lat === null) return 'Add the place on the map.'
  return null
}

export function Address({ project }) {
  const saved = project.address
  const draft = useDraft({
    sector: toText(saved?.sector),
    block: toText(saved?.block),
    road: toText(saved?.road),
    plot: toText(saved?.plot),
    area: saved?.area ?? 'Uttara',
    city: saved?.city ?? 'Dhaka',
    lat: saved?.lat ?? null,
    lng: saved?.lng ?? null,
    precise: saved?.precise ?? false,
  })
  const [pasted, setPasted] = useState('')
  const [pasteError, setPasteError] = useState(null)
  const { values, change } = draft
  const { sector, lat, lng, precise } = values
  const hasPlace = lat !== null

  function paste(text) {
    setPasted(text)
    const place = readPlace(text)
    if (place) change({ ...place, precise: true })
    if (place || !text.trim()) setPasteError(null)
    else if (/goo\.gl/.test(text)) {
      setPasteError('Google’s short link does not say where it is. Copy the two numbers instead.')
    } else setPasteError('No place found in this yet. It should look like 23.866700, 90.355900')
  }

  function useMyPlace() {
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => paste(`${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}`),
      () => setPasteError('Your phone did not give its place. Allow it in the browser, or paste the numbers.'),
      { enableHighAccuracy: true, timeout: 15000 },
    )
  }

  return (
    <PartForm
      draft={draft}
      isPublished={project.is_published}
      onSave={() => draft.save('PATCH', `/projects/${project.slug}`, { address: values }, findProblem(values))}
    >
      <div>
        <p className="mb-2 text-xl font-semibold">Address plate</p>
        <PlateFields value={values} onChange={change} />
        <p className="mt-2 text-base text-muted">Leave Block empty where a sector has no blocks.</p>
      </div>
      <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
        <TextField label="Area" required maxLength={60} value={values.area} onChange={(area) => change({ area })} />
        <TextField label="City" required maxLength={60} value={values.city} onChange={(city) => change({ city })} />
      </div>
      <div>
        <TextField
          label="Place on the map"
          hint="In Google Maps, hold your finger on the plot until a pin drops. Copy the two numbers it shows, and paste them here."
          placeholder="23.866700, 90.355900"
          autoComplete="off"
          value={pasted}
          onChange={paste}
          error={pasteError}
        />
        <button
          type="button"
          onClick={useMyPlace}
          className="mt-1 min-h-12 font-semibold text-indigo underline underline-offset-4"
        >
          I am standing on the plot, use my place
        </button>
        <p className="mt-2 font-semibold" aria-live="polite">
          {!hasPlace && 'There is no place yet.'}
          {hasPlace && !precise && `The pin is in the middle of Sector ${sector}. With the exact place, visitors get directions.`}
          {hasPlace && precise && `The pin is on ${lat}, ${lng}.`}
          {hasPlace && !isOnMap(values) && ' That is outside our map of Uttara, so the pin will not show.'}
        </p>
        <div className="mt-4 max-w-xl">
          <UttaraMap
            activeId="here"
            points={[officePoint, ...(hasPlace ? [{ id: 'here', label: project.name.replace('Indigo ', ''), lat, lng }] : [])]}
          />
        </div>
      </div>
    </PartForm>
  )
}
