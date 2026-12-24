import { useState } from 'react'
import { Form, redirect, useNavigation } from 'react-router'
import { adminMeta, ask, nextPage } from '../../admin/client.js'
import { PasswordField } from '../../admin/password-field.jsx'
import { Button } from '../../components/button.jsx'
import { Logo } from '../../components/logo.jsx'
import { TextField } from '../../forms/text-field.jsx'

export const meta = adminMeta('Sign in')

// Somebody who is signed in already goes straight on.
export async function clientLoader({ request }) {
  const response = await ask('/me').catch(() => null)
  if (response?.ok) throw redirect(nextPage(request))
  return null
}

export async function clientAction({ request }) {
  const form = await request.formData()
  const response = await ask('/login', {
    method: 'POST',
    body: { email: form.get('email').trim(), password: form.get('password'), remember: form.has('remember') },
  }).catch(() => null)

  if (response?.ok) return redirect(nextPage(request))
  if (response?.status === 422) return 'This email and password do not match.'
  if (response?.status === 429) {
    const minutes = Math.ceil(Number(response.headers.get('Retry-After')) / 60) || 5
    return `Too many tries. Wait ${minutes} ${minutes === 1 ? 'minute' : 'minutes'}, then try again.`
  }
  if (response?.status === 419) return 'This page was open for a long time. Please try again.'
  return 'No answer from the server. Check your internet connection and try again.'
}

function LoginFrame({ children }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <main className="wrap flex flex-col justify-center py-10">
        <div className="mx-auto w-full max-w-md">
          <Logo className="h-12 w-auto" />
          {children}
        </div>
      </main>
      <div className="hidden items-end justify-center overflow-hidden bg-night lg:flex" aria-hidden="true">
        <img
          src="/images/sofiyaa/05-evening-734.webp"
          alt=""
          width="734"
          height="1102"
          className="roof-window aspect-[2/3] w-[min(62%,60dvh)] object-cover"
        />
      </div>
    </div>
  )
}

export function HydrateFallback() {
  return (
    <LoginFrame>
      <p className="mt-10 text-muted">Loading…</p>
    </LoginFrame>
  )
}

export default function Login({ actionData: problem }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const isBusy = useNavigation().state !== 'idle'

  return (
    <LoginFrame>
      <h1 className="display mt-12 text-4xl text-indigo">Sign in</h1>
      <p className="mt-3 text-muted">For the Indigo Landmark office.</p>
      <Form method="post" className="mt-8">
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          required
          maxLength={255}
          value={email}
          onChange={setEmail}
        />
        <PasswordField
          className="mt-7"
          autoComplete="current-password"
          maxLength={255}
          value={password}
          onChange={setPassword}
        />
        <label className="mt-5 flex min-h-12 cursor-pointer items-center gap-3 text-lg">
          <input type="checkbox" name="remember" className="-mt-1 size-5 accent-indigo" />
          Keep me signed in on this device
        </label>
        <p role="alert" className="mt-3 font-semibold text-brick empty:hidden">
          {!isBusy && problem}
        </p>
        <Button type="submit" className="mt-5 w-full" disabled={isBusy}>
          {isBusy ? 'Signing in…' : 'Sign in'}
        </Button>
      </Form>
      <p className="mt-8 text-base text-muted">Forgot your password? Ask the owner to set a new one.</p>
    </LoginFrame>
  )
}
