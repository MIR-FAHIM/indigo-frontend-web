const tones = {
  light:
    'border-muted/70 hover:border-indigo has-checked:border-indigo has-checked:bg-indigo has-checked:text-white has-focus-visible:outline-indigo',
  night:
    'border-white/40 hover:border-white has-checked:border-leaf has-checked:bg-leaf has-checked:text-night has-focus-visible:outline-leaf',
}

// A row of buttons to pick from. `options` is a list of { key, label }.
// With `multiple`, `value` is the list of picked keys. With `inOneLine`, the legend is
// hidden and the buttons scroll sideways when they do not fit.
export function Choices({ name, legend, options, value, onChange, multiple = false, inOneLine = false, tone = 'light' }) {
  const isPicked = (key) => (multiple ? value.includes(key) : value === key)

  function pick(key) {
    if (!multiple) onChange(key)
    else onChange(isPicked(key) ? value.filter((item) => item !== key) : [...value, key])
  }

  return (
    <fieldset className="min-w-0">
      <legend className={inOneLine ? 'sr-only' : 'text-xl font-semibold'}>{legend}</legend>
      <div className={inOneLine ? 'relative -m-2 flex gap-2 overflow-x-auto p-2 [scrollbar-width:none]' : 'mt-3 flex flex-wrap gap-2'}>
        {options.map(({ key, label }) => (
          <label
            key={key}
            className={`flex min-h-12 min-w-16 shrink-0 cursor-pointer items-center justify-center rounded-sm border px-4 pt-0.5 font-semibold transition-colors select-none has-focus-visible:outline-3 has-focus-visible:outline-offset-3 ${tones[tone]}`}
          >
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              className="sr-only"
              checked={isPicked(key)}
              onChange={() => pick(key)}
            />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
