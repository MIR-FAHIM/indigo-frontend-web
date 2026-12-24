import { useId, useState } from 'react'
import { Link, useFetcher, useRouteLoaderData } from 'react-router'
import { ButtonLink } from '../components/button.jsx'
import { Icon } from '../components/icon.jsx'
import { Choices } from '../forms/choices.jsx'
import { ConfirmDialog } from './confirm-dialog.jsx'
import { messageKinds, messageStatuses } from './message-words.js'
import { phoneNumbers } from './phone.js'
import { when } from './times.js'
import { useIsOwner } from './use-is-owner.js'

function useMessageChange(id) {
  const { submit, state, data } = useFetcher()
  return {
    save: (change) => submit({ id, ...change }, { method: 'patch', encType: 'application/json' }),
    isSaving: state !== 'idle',
    result: state === 'idle' ? data : undefined,
  }
}

function StatusChoice({ message }) {
  const { save, isSaving, result } = useMessageChange(message.id)
  const [picked, setPicked] = useState(message.status)
  return (
    <div>
      <Choices
        name="status"
        legend="Where are you with it?"
        options={messageStatuses}
        value={isSaving ? picked : message.status}
        onChange={(status) => {
          setPicked(status)
          save({ status })
        }}
      />
      <p role="alert" className="mt-2 font-semibold text-brick empty:hidden">
        {result?.problem}
      </p>
    </div>
  )
}

// Saves by itself as soon as you leave the box, for example by pressing Call.
function Note({ message }) {
  const id = useId()
  const { save, isSaving, result } = useMessageChange(message.id)
  const [note, setNote] = useState(message.note ?? '')
  const isChanged = note.trim() !== (message.note ?? '')
  const saveNote = () => isChanged && !isSaving && save({ note: note.trim() })

  return (
    <div>
      <label htmlFor={id} className="text-xl font-semibold">
        Note
      </label>
      <p className="text-base text-muted">Only people in this panel see it.</p>
      <textarea
        id={id}
        value={note}
        maxLength={2000}
        onChange={(event) => setNote(event.target.value)}
        onBlur={saveNote}
        className="mt-2 block min-h-28 w-full rounded-sm border border-muted/70 bg-white px-4 py-3 text-lg leading-normal transition-colors hover:border-indigo"
      />
      <div className="mt-2 flex min-h-12 items-center gap-4">
        {isChanged && !isSaving && (
          <button
            type="button"
            onClick={saveNote}
            className="min-h-12 shrink-0 rounded-sm border border-indigo/35 px-5 pt-0.5 font-semibold text-indigo transition-colors hover:border-indigo hover:bg-sky"
          >
            Save note
          </button>
        )}
        <p aria-live="polite" className={result?.problem ? 'font-semibold text-brick' : 'text-muted'}>
          {isSaving ? 'Saving…' : (result?.problem ?? (result && !isChanged && 'Saved.'))}
        </p>
      </div>
    </div>
  )
}

// For people who ask us to delete their details, as the privacy page offers.
function DeleteMessage({ message, backTo }) {
  const { submit, state, data } = useFetcher()
  const [isAsking, setIsAsking] = useState(false)
  return (
    <div className="border-t border-line pt-4">
      <button
        type="button"
        disabled={state !== 'idle'}
        onClick={() => setIsAsking(true)}
        className="min-h-12 font-semibold text-brick underline underline-offset-4"
      >
        Delete this message
      </button>
      <p role="alert" className="font-semibold text-brick empty:hidden">
        {state === 'idle' && data?.problem}
      </p>
      {isAsking && (
        <ConfirmDialog
          title="Delete this message for good?"
          confirm="Delete for good"
          onConfirm={() => {
            setIsAsking(false)
            submit({ id: message.id, backTo }, { method: 'delete', encType: 'application/json' })
          }}
          onClose={() => setIsAsking(false)}
        >
          <p>The name, phone number, message and note of {message.name} cannot be brought back.</p>
          <p>Did they ask you to delete their details? Then delete your WhatsApp chat with them too.</p>
        </ConfirmDialog>
      )}
    </div>
  )
}

export function MessageDetail({ message, backTo }) {
  const { name: myName } = useRouteLoaderData('routes/admin/frame')
  const isOwner = useIsOwner()
  const { call, whatsapp } = phoneNumbers(message.phone)
  const greeting = `Hello ${message.name}, I am ${myName} from Indigo Landmark. Thank you for your message.`
  return (
    <article>
      <Link
        to={backTo}
        className="-mt-2 mb-3 inline-flex min-h-12 items-center gap-2 font-semibold text-indigo lg:hidden"
      >
        <Icon name="back" className="-mt-1 size-5" />
        All messages
      </Link>
      <h2 className="display text-3xl break-words text-indigo lg:text-4xl">{message.name}</h2>
      <p className="mt-2 text-muted">
        {messageKinds[message.kind]}. {when(message.sent_at)}
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <ButtonLink href={`tel:${call}`} icon="phone">
          Call {message.phone}
        </ButtonLink>
        {whatsapp && (
          <ButtonLink href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(greeting)}`} look="leaf" icon="chat">
            WhatsApp
          </ButtonLink>
        )}
      </div>
      <p className="mt-6 rounded-sm bg-sky p-5 text-lg leading-normal break-words whitespace-pre-line">
        {message.text}
      </p>
      <div className="mt-8 grid gap-8">
        <StatusChoice message={message} />
        <Note message={message} />
        {isOwner && <DeleteMessage message={message} backTo={backTo} />}
      </div>
    </article>
  )
}
