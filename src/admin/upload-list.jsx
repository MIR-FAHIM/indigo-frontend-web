import { useId } from 'react'
import { Icon } from '../components/icon.jsx'
import { UnsavedGuard } from './unsaved.jsx'

// iPhones turn their own photo type into a JPG when a page asks for these.
const types = 'image/jpeg,image/png,image/webp'

const buttonLooks = {
  primary: 'border-transparent bg-indigo text-white hover:bg-indigo-dark',
  outline: 'border-indigo/35 text-indigo hover:border-indigo hover:bg-sky',
}

export function FileButton({ look = 'primary', icon = 'plus', multiple = true, children, onPick }) {
  const id = useId()
  return (
    <div>
      <input
        id={id}
        type="file"
        accept={types}
        multiple={multiple}
        className="peer sr-only"
        onChange={(event) => {
          const files = [...event.target.files]
          event.target.value = '' // so that the same photo can be picked again
          if (files.length > 0) onPick(files)
        }}
      />
      <label
        htmlFor={id}
        className={`inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-sm border px-5 pt-0.5 font-semibold transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-indigo ${buttonLooks[look]}`}
      >
        {icon && <Icon name={icon} className="-mt-0.5 size-5" />}
        {children}
      </label>
    </div>
  )
}

// The photos that are still on their way, and those that did not arrive.
export function UploadList({ uploads }) {
  const { jobs, isSending, retry, drop } = uploads
  const sending = jobs.filter(({ problem }) => !problem).length
  return (
    <div aria-live="polite">
      <UnsavedGuard isChanged={isSending} />
      {isSending && (
        <p className="font-semibold">
          {sending === 1 ? 'Sending 1 photo…' : `Sending ${sending} photos…`}{' '}
          <span className="font-normal text-muted">Keep this page open.</span>
        </p>
      )}
      <ul className="mt-3 grid gap-3 empty:hidden">
        {jobs.map((job) => (
          <li key={job.id} className="flex items-center gap-4">
            <img
              src={job.preview}
              alt=""
              className={`h-20 w-16 shrink-0 rounded-sm bg-sky object-cover ${job.problem ? '' : 'motion-safe:animate-pulse'}`}
            />
            {job.problem ? (
              <div className="min-w-0">
                <p className="leading-snug font-semibold text-brick">{job.problem}</p>
                <p className="flex gap-6 font-semibold text-indigo">
                  <button type="button" onClick={() => retry(job)} className="min-h-11 underline underline-offset-4">
                    Try again
                  </button>
                  <button type="button" onClick={() => drop(job)} className="min-h-11 underline underline-offset-4">
                    Leave it out
                  </button>
                </p>
              </div>
            ) : (
              <p className="min-w-0 truncate text-muted">{job.name}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
