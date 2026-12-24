import { useId } from 'react'
import { Icon } from '../components/icon.jsx'
import { Picture } from '../components/picture.jsx'

const stepButton =
  'grid size-12 shrink-0 place-items-center rounded-sm border border-muted/70 text-indigo transition-colors enabled:hover:border-indigo enabled:hover:bg-sky disabled:opacity-35'

// A small number with buttons, for a thumb. `format` puts the number into words.
export function Stepper({ label, hint, value, min, max, onChange, format = String }) {
  const id = useId()
  return (
    <div>
      <p id={id} className="text-xl font-semibold">
        {label}
      </p>
      {hint && <p className="text-base leading-snug text-muted">{hint}</p>}
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          aria-label="One less"
          aria-describedby={id}
          disabled={value <= min}
          onClick={() => onChange(value - 1)}
          className={stepButton}
        >
          <Icon name="minus" />
        </button>
        <output aria-labelledby={id} aria-live="polite" className="min-w-12 pt-1 text-center text-2xl font-bold text-indigo">
          {format(value)}
        </output>
        <button
          type="button"
          aria-label="One more"
          aria-describedby={id}
          disabled={value >= max}
          onClick={() => onChange(value + 1)}
          className={stepButton}
        >
          <Icon name="plus" />
        </button>
      </div>
    </div>
  )
}

export function Tick({ checked, onChange, children }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-sm border border-dashed border-brick p-4 leading-snug">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 size-6 shrink-0 accent-indigo"
      />
      <span>{children}</span>
    </label>
  )
}

// Pick one of the building's pictures. `none` names the choice without a picture.
export function PictureChoice({ legend, hint, pictures, value, onChange, none }) {
  const name = useId()
  const options = [...(none ? [{ id: null }] : []), ...pictures]
  return (
    <fieldset className="min-w-0">
      <legend className="text-xl font-semibold">{legend}</legend>
      {hint && <p className="text-base leading-snug text-muted">{hint}</p>}
      <div className="relative -mx-1 mt-1 flex gap-2.5 overflow-x-auto p-2 pl-1">
        {options.map((picture) => (
          <label
            key={picture.id}
            className="relative grid h-28 w-20 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-sm bg-sky text-center text-base leading-tight font-semibold text-indigo outline-indigo has-checked:outline-3 has-checked:outline-offset-2 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-leaf"
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === picture.id}
              onChange={() => onChange(picture.id)}
            />
            {picture.id === null ? none : <Picture image={picture} sizes="5rem" className="size-full" />}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
