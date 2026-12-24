import { useState } from 'react'
import { Link } from 'react-router'
import { Button, ButtonLink } from '../components/button.jsx'
import { TextField } from '../forms/text-field.jsx'
import { ConfirmDialog } from './confirm-dialog.jsx'
import { useChange } from './use-change.js'

const partLink = ({ slug }, part) => `/admin/project?${new URLSearchParams({ building: slug, part })}`

// Whether the building is on the website, and the button that changes it.
export function PublishPanel({ project, isOwner }) {
  const { slug, name, is_published: isPublished, missing } = project
  const [isAsking, setIsAsking] = useState(false)
  const { save, isSaving, problem } = useChange()
  const publish = (next) => save('PUT', `/projects/${slug}/published`, { is_published: next })

  return (
    <section
      aria-label="On the website"
      className={`mt-5 rounded-sm p-5 ${isPublished ? 'bg-sky' : 'border border-dashed border-brick'}`}
    >
      <p className="flex items-center gap-2.5 text-lg font-semibold">
        <span aria-hidden="true" className={`-mt-1 size-3.5 ${isPublished ? 'bg-leaf' : 'border-2 border-brick'}`} />
        {isPublished ? 'On the website' : 'Not on the website'}
      </p>
      {missing.length > 0 && (
        <p className="mt-2 leading-snug">
          Its page still needs{' '}
          {missing.map(({ part, text }, index) => (
            <span key={text}>
              {index > 0 && (index === missing.length - 1 ? ' and ' : ', ')}
              {isOwner || part === 'pictures' ? (
                <Link to={partLink(project, part)} className="font-semibold text-indigo underline underline-offset-4">
                  {text}
                </Link>
              ) : (
                text
              )}
            </span>
          ))}
          .
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        {isPublished ? (
          <ButtonLink href={`${window.location.origin}/projects/${slug}`} look="outline">
            See its page
          </ButtonLink>
        ) : (
          missing.length === 0 && (
            <ButtonLink to={`/admin/preview?building=${slug}`} look="outline">
              Preview
            </ButtonLink>
          )
        )}
        {isOwner && !isPublished && (
          <Button disabled={isSaving || missing.length > 0} onClick={() => publish(true)}>
            Put it on the website
          </Button>
        )}
        {isOwner && isPublished && (
          <button
            type="button"
            disabled={isSaving}
            onClick={() => setIsAsking(true)}
            className="min-h-12 px-1 font-semibold text-indigo underline underline-offset-4"
          >
            Take it off
          </button>
        )}
      </div>
      <p role="alert" className="mt-3 font-semibold text-brick empty:hidden">
        {problem}
      </p>
      {isAsking && (
        <ConfirmDialog
          title={`Take ${name} off the website?`}
          confirm="Take it off"
          onConfirm={() => {
            setIsAsking(false)
            publish(false)
          }}
          onClose={() => setIsAsking(false)}
        >
          <p>Visitors no longer see it, its photos or its videos. Nothing is deleted, so you can put it back any time.</p>
        </ConfirmDialog>
      )}
    </section>
  )
}

export function DeleteProject({ project }) {
  const { slug, name } = project
  const [isAsking, setIsAsking] = useState(false)
  const [typed, setTyped] = useState('')
  const { save, isSaving, problem } = useChange()

  return (
    <div className="mt-8">
      <button
        type="button"
        disabled={isSaving}
        onClick={() => setIsAsking(true)}
        className="min-h-12 font-semibold text-brick underline underline-offset-4"
      >
        Delete this project
      </button>
      <p role="alert" className="font-semibold text-brick empty:hidden">
        {problem}
      </p>
      {isAsking && (
        <ConfirmDialog
          title={`Delete ${name} for good?`}
          confirm="Delete for good"
          canConfirm={typed.trim() === name}
          onConfirm={() => {
            setIsAsking(false)
            save('DELETE', `/projects/${slug}`, { name })
          }}
          onClose={() => setIsAsking(false)}
        >
          <p>
            Its flats, their history, its site photos and its videos go too. This cannot be undone. To only hide it, take it
            off the website instead.
          </p>
          <TextField label={`Type ${name} to go on`} autoComplete="off" value={typed} onChange={setTyped} />
        </ConfirmDialog>
      )}
    </div>
  )
}
