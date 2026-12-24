import { useState } from 'react'
import { Button } from '../components/button.jsx'
import { useChange } from './use-change.js'

// How many samples the website still shows, and the button that takes them all off with `path`.
export function SamplesNote({ count, one, many, path }) {
  const { save, isSaving, problem } = useChange()
  const [isAsking, setIsAsking] = useState(false)
  if (count === 0) return null
  const it = count === 1 ? 'it' : 'them'
  return (
    <section className="mt-10 max-w-3xl rounded-sm border border-dashed border-brick p-5" aria-label="Samples">
      <p>
        The website still shows {count} {count === 1 ? one : many} marked “Sample” here, after your own. Take {it} off once
        you have added a few real ones.
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        {isAsking ? (
          <>
            <Button disabled={isSaving} onClick={() => save('DELETE', path)}>
              Yes, take {it} off
            </Button>
            <Button look="outline" onClick={() => setIsAsking(false)}>
              Not yet
            </Button>
          </>
        ) : (
          <Button look="outline" onClick={() => setIsAsking(true)}>
            Take the {count === 1 ? 'sample' : 'samples'} off
          </Button>
        )}
      </div>
      <p role="alert" className="mt-3 font-semibold text-brick empty:hidden">
        {problem}
      </p>
    </section>
  )
}
