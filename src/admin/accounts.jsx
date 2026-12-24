import { useState } from 'react'
import { Button } from '../components/button.jsx'
import { TextField } from '../forms/text-field.jsx'
import { ConfirmDialog } from './confirm-dialog.jsx'
import { SignInAgain } from './part-form.jsx'
import { PasswordField } from './password-field.jsx'
import { useChange } from './use-change.js'

const newPassword = { autoComplete: 'new-password', minLength: 10, maxLength: 255, hint: 'At least 10 characters.' }

function Problem({ change: { problem, isSignedOut } }) {
  return (
    <p role="alert" className="font-semibold text-brick empty:hidden">
      {problem}
      {isSignedOut && <SignInAgain />}
    </p>
  )
}

function AddStaff({ onDone, onCancel }) {
  const [person, setPerson] = useState({ name: '', email: '', password: '' })
  const change = useChange(() =>
    onDone(`${person.name.trim()} can sign in now, at ${window.location.host}/admin. Tell them the password yourself.`),
  )
  const field = (key) => ({ value: person[key], onChange: (text) => setPerson({ ...person, [key]: text }) })

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        change.save('POST', '/accounts', person)
      }}
      className="grid gap-6 rounded-sm bg-sky/60 p-5 sm:p-7"
    >
      <TextField label="Name" autoComplete="off" required maxLength={80} {...field('name')} />
      <TextField label="Email" hint="They sign in with it." type="email" autoComplete="off" required maxLength={255} {...field('email')} />
      <PasswordField {...newPassword} {...field('password')} />
      <Problem change={change} />
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={change.isSaving}>
          Add them
        </Button>
        <Button type="button" look="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}

function PasswordDialog({ person, onDone, onClose }) {
  const [password, setPassword] = useState('')
  const change = useChange(() =>
    onDone(`${person.name} has a new password. Tell them yourself.`),
  )
  return (
    <ConfirmDialog
      title={`A new password for ${person.name}`}
      confirm="Set it"
      canConfirm={!change.isSaving}
      onConfirm={() => change.save('PUT', `/accounts/${person.id}/password`, { password })}
      onClose={onClose}
    >
      <p>The old one stops working, and they are signed out on every device.</p>
      <PasswordField {...newPassword} value={password} onChange={setPassword} />
      <Problem change={change} />
    </ConfirmDialog>
  )
}

function RemoveDialog({ person, onDone, onClose }) {
  const change = useChange(() => onDone(`${person.name} cannot sign in any more.`))
  return (
    <ConfirmDialog
      title={`Remove ${person.name}?`}
      confirm="Remove"
      canConfirm={!change.isSaving}
      onConfirm={() => change.save('DELETE', `/accounts/${person.id}`)}
      onClose={onClose}
    >
      <p>They are signed out at once and cannot sign in again. What they changed on the website stays.</p>
      <Problem change={change} />
    </ConfirmDialog>
  )
}

const dialogs = { password: PasswordDialog, remove: RemoveDialog }

// Everybody who can sign in. The panel changes staff only; owners change on the server.
export function Accounts({ accounts }) {
  const [open, setOpen] = useState(null) // { what, person }
  const [news, setNews] = useState('')
  const Dialog = dialogs[open?.what]
  const close = () => setOpen(null)
  const done = (text) => {
    setNews(text)
    close()
  }
  const show = (what, person) => {
    setNews('')
    setOpen({ what, person })
  }
  const action = 'min-h-11 font-semibold underline underline-offset-4'

  return (
    <>
      <ul className="divide-y divide-line border-y border-line">
        {accounts.map((person) => (
          <li key={person.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4">
            <div className="min-w-0">
              <p className="text-lg leading-snug font-semibold break-words">{person.name}</p>
              <p className="leading-snug break-words text-muted">
                {person.role === 'owner' ? 'Owner' : 'Staff'}, {person.email}
              </p>
            </div>
            {person.role === 'staff' && (
              <div className="flex gap-6">
                <button type="button" onClick={() => show('password', person)} className={`${action} text-indigo`}>
                  New password<span className="sr-only"> for {person.name}</span>
                </button>
                <button type="button" onClick={() => show('remove', person)} className={`${action} text-brick`}>
                  Remove<span className="sr-only"> {person.name}</span>
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-5 text-lg font-semibold empty:hidden">
        {news}
      </p>
      <div className="mt-5">
        {open?.what === 'add' ? (
          <AddStaff onDone={done} onCancel={close} />
        ) : (
          <Button icon="plus" onClick={() => show('add')}>
            Add staff
          </Button>
        )}
      </div>
      {Dialog && <Dialog key={open.person.id} person={open.person} onDone={done} onClose={close} />}
    </>
  )
}
