import { useState } from 'react'
import { Link, redirect, useNavigation, useSubmit } from 'react-router'
import { adminMeta, createProject } from '../../admin/client.js'
import { Stepper } from '../../admin/fields.jsx'
import { useIsOwner } from '../../admin/use-is-owner.js'
import { Button } from '../../components/button.jsx'
import { Icon } from '../../components/icon.jsx'
import { projectStatuses } from '../../config/project-status.js'
import { Choices } from '../../forms/choices.jsx'
import { TextField } from '../../forms/text-field.jsx'

export const meta = adminMeta('New project')

export async function clientAction({ request }) {
  const { slug, problem } = await createProject(await request.json())
  return problem ? { problem } : redirect(`/admin/project?building=${slug}`)
}

export default function NewProject({ actionData }) {
  const [name, setName] = useState('')
  const [status, setStatus] = useState('ongoing')
  const [floors, setFloors] = useState(7)
  const submit = useSubmit()
  const isSaving = useNavigation().state !== 'idle'
  const isOwner = useIsOwner()

  return (
    <div className="max-w-2xl">
      <Link to="/admin/projects" className="-mt-2 mb-3 inline-flex min-h-12 items-center gap-2 font-semibold text-indigo">
        <Icon name="back" className="-mt-1 size-5" />
        All projects
      </Link>
      <h1 className="display text-4xl text-indigo lg:text-5xl">Add a project</h1>
      {isOwner ? (
        <form
          className="mt-7 grid gap-8"
          onSubmit={(event) => {
            event.preventDefault()
            submit({ name, status, floors }, { method: 'post', encType: 'application/json' })
          }}
        >
          <p className="text-lg text-muted">It stays off the website until its page is complete and you put it there.</p>
          <TextField label="Name" required maxLength={60} placeholder="Indigo …" value={name} onChange={setName} />
          <Choices name="status" legend="What kind?" options={projectStatuses} value={status} onChange={setStatus} />
          <Stepper
            label="Floors with a flat"
            hint="The ground floor is extra."
            value={floors}
            min={1}
            max={30}
            onChange={setFloors}
          />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button type="submit" disabled={isSaving}>
              Add it
            </Button>
            <p role="alert" className="font-semibold text-brick empty:hidden">
              {!isSaving && actionData?.problem}
            </p>
          </div>
        </form>
      ) : (
        <p className="mt-4 text-lg">Only the owner can add a project.</p>
      )}
    </div>
  )
}
