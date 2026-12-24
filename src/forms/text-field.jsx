import { useId } from 'react'

export function FieldError({ id, children }) {
  if (!children) return null
  return (
    <p id={id} className="mt-2 font-semibold text-brick">
      {children}
    </p>
  )
}

// One labelled input. `long` makes it a text box with several lines, `hint` explains it.
export function TextField({ label, hint, optional = false, error, long = false, className = '', onChange, ...input }) {
  const id = useId()
  const Field = long ? 'textarea' : 'input'
  return (
    <div className={className}>
      <label htmlFor={id} className="text-xl font-semibold">
        {label}
        {optional && <span className="text-base font-normal text-muted"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-base leading-snug text-muted">
          {hint}
        </p>
      )}
      <Field
        id={id}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`mt-2 block w-full rounded-sm border border-muted/70 bg-white px-4 pt-0.5 text-lg transition-colors hover:border-indigo aria-invalid:border-brick ${long ? 'min-h-32 py-3 leading-normal' : 'h-12'}`}
        {...input}
      />
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  )
}
