// A list where picking a step changes the picture beside it. On small screens
// only the picked step is open, so the list and the picture fit together.
export function StepList({ steps, active, onPick, tone = 'light' }) {
  const night = tone === 'night'
  return (
    <ol className={`divide-y border-y ${night ? 'divide-white/20 border-white/20' : 'divide-line border-line'}`}>
      {steps.map(({ when, title, text }, index) => {
        const open = index === active
        return (
          <li key={title} className="group relative flex gap-4 py-3.5 lg:py-5">
            <span
              aria-hidden="true"
              className={`mt-1 size-4 shrink-0 border-2 transition-colors ${
                open ? 'border-leaf bg-leaf' : `group-hover:border-leaf ${night ? 'border-white/40' : 'border-indigo/40'}`
              }`}
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-xl leading-tight font-semibold">
                <button
                  type="button"
                  aria-pressed={open}
                  onClick={() => onPick(index)}
                  className="flex min-h-7 w-full cursor-pointer flex-wrap justify-between gap-x-4 text-left after:absolute after:inset-0"
                >
                  {title}
                  {when && <span className={`text-base font-medium ${night ? 'text-mist' : 'text-muted'}`}>{when}</span>}
                </button>
              </h3>
              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-settle lg:grid-rows-[1fr] ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <p className={`overflow-hidden ${night ? 'text-mist' : 'text-muted'}`}>
                  <span className="block pt-1.5">{text}</span>
                </p>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
