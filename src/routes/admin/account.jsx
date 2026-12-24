import { Link, redirect, useFetcher, useRouteLoaderData } from 'react-router'
import { adminMeta, adminSave } from '../../admin/client.js'
import { Button } from '../../components/button.jsx'
import { Icon } from '../../components/icon.jsx'

export const meta = adminMeta('Account')

const roles = {
  owner: 'Owner. You can do everything in the panel.',
  staff: 'Staff. You can change flats, pictures, photos, videos and news, and answer messages.',
}

export async function clientAction({ request }) {
  const form = await request.formData()
  const answer = await adminSave('POST', '/logout', { everywhere: form.get('where') === 'everywhere' })
  return answer.problem === null ? redirect('/admin/login') : answer
}

export default function Account() {
  const { name, email, role } = useRouteLoaderData('routes/admin/frame')
  const { Form, data: answer, state } = useFetcher()
  return (
    <div className="max-w-2xl">
      <h1 className="display text-4xl text-indigo lg:text-5xl">{name}</h1>
      <dl className="mt-7 divide-y divide-line border-y border-line">
        <div className="py-4">
          <dt className="text-muted">Email</dt>
          <dd className="text-lg font-semibold break-words">{email}</dd>
        </div>
        <div className="py-4">
          <dt className="text-muted">Role</dt>
          <dd className="text-lg font-semibold">{roles[role]}</dd>
        </div>
        {role === 'owner' && (
          <div className="py-4">
            <dt className="text-muted">Your own password</dt>
            <dd className="text-lg">
              Change it on the server: run <code className="bg-sky px-1.5 py-0.5 text-base">php artisan admin</code> in the
              Laravel folder.
            </dd>
          </div>
        )}
      </dl>
      {role === 'owner' && (
        <Link
          to="/admin/people"
          className="mt-7 flex min-h-16 items-center justify-between gap-4 rounded-sm bg-sky px-5 py-3 transition-colors hover:bg-line/60"
        >
          <span className="leading-snug">
            <span className="block text-lg font-semibold">People</span>
            <span className="block">Directors, and staff who can sign in</span>
          </span>
          <Icon name="arrow" className="size-6 text-indigo" />
        </Link>
      )}
      <Form method="post" className="mt-8 flex flex-wrap gap-3">
        <Button type="submit" disabled={state !== 'idle'}>
          Sign out
        </Button>
        <Button type="submit" name="where" value="everywhere" look="outline" disabled={state !== 'idle'}>
          Sign out on all devices
        </Button>
      </Form>
      <p role="alert" className="mt-4 font-semibold text-brick empty:hidden">
        {answer && 'You are still signed in. Check your internet connection and try again.'}
      </p>
      <p className="mt-6 text-base text-muted">
        Lost a phone, or used a shared computer? Signing out on all devices closes the panel there too.
      </p>
    </div>
  )
}
