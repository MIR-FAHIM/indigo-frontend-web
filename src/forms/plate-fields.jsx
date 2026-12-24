import { useId } from 'react'
import { FieldError } from './text-field.jsx'

const cells = [
  ['sector', 'Sector'],
  ['block', 'Block'],
  ['road', 'Road'],
  ['plot', 'Plot'],
]

// The address plate from our project pages, to fill in.
export function PlateFields({ value, onChange, error }) {
  const errorId = useId()
  return (
    <div>
      <div
        className={`grid max-w-md grid-cols-4 divide-x rounded-sm border bg-white ${error ? 'divide-brick/40 border-brick' : 'divide-line border-muted/70'}`}
      >
        {cells.map(([key, label]) => (
          <label key={key} className="flex flex-col items-center pt-3 font-medium text-muted">
            <span className="leading-none">{label}</span>
            <input
              name={key}
              value={value[key]}
              onChange={(event) => onChange({ ...value, [key]: event.target.value })}
              maxLength={6}
              autoComplete="off"
              autoCapitalize="characters"
              placeholder="–"
              aria-invalid={key === 'sector' && Boolean(error)}
              aria-describedby={key === 'sector' && error ? errorId : undefined}
              className="h-14 w-full min-w-0 bg-transparent pt-1 text-center text-3xl font-bold font-stretch-75% text-indigo -outline-offset-3 placeholder:text-mist"
            />
          </label>
        ))}
      </div>
      <FieldError id={errorId}>{error}</FieldError>
    </div>
  )
}
