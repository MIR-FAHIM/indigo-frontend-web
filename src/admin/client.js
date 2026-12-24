import { data, redirect } from 'react-router'

// The panel signs in with a cookie, so it calls Laravel through the website's own address.
const base = '/api/v1/admin'

// Proof that a change comes from the panel, for browsers too old to say so themselves.
function forgeryToken() {
  const cookie = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/)
  return cookie ? decodeURIComponent(cookie[1]) : ''
}

export function ask(path, { method = 'GET', body } = {}) {
  const isForm = body instanceof FormData
  const text = body && !isForm ? JSON.stringify(body) : undefined
  return fetch(base + path, {
    method,
    headers: {
      Accept: 'application/json',
      ...(text && { 'Content-Type': 'application/json' }),
      ...(method !== 'GET' && { 'X-XSRF-TOKEN': forgeryToken() }),
    },
    body: isForm ? body : text,
    // Finish small changes even when the phone switches to a call. Browsers refuse this for big ones.
    keepalive: method !== 'GET' && !isForm && (text?.length ?? 0) < 15000,
  })
}

// Sends people who are not signed in to the login page, which brings them back afterwards.
function checkLogin(response, { pathname, search }) {
  if (!isSignedOut(response)) return
  throw redirect(`/admin/login?${new URLSearchParams({ next: pathname + search })}`)
}

export async function adminGet(request, path) {
  const response = await ask(path)
  // On the page itself the address bar knows more, such as the floor picked a moment ago.
  const page = new URL(request.url)
  checkLogin(response, page.pathname === window.location.pathname ? window.location : page)
  if (response.status === 403 || response.status === 404) return null
  if (!response.ok) throw new Error(`GET ${path} failed with HTTP ${response.status}`)
  return (await response.json()).data
}

const isSignedOut = (response) => response?.status === 401 || response?.status === 419

// What went wrong, as a sentence, or null when it is saved.
async function problemIn(response) {
  if (response?.ok) return null
  switch (response?.status) {
    case 403:
      return 'Not saved. Only the owner can change this.'
    case 404:
      return 'This is not there any more.'
    case 409:
      return 'Somebody else changed this a moment ago. You now see the newest status.'
    case 413:
      return 'Not saved. This file is too big.'
    case 422:
      return `Not saved. ${(await response.json()).message}`
    default:
      return 'Not saved. Check your internet connection and try again.'
  }
}

const send = (method, path, body) => ask(path, { method, body }).catch(() => null)

// Saves a change and gives the answer for a page's clientAction: `problem` is a sentence, or null
// when it is saved. Everything in `about` comes back with it.
export async function adminSave(method, path, body, about = {}) {
  const response = await send(method, path, body)
  if (response) checkLogin(response, window.location)
  const answer = { ...about, problem: await problemIn(response) }
  const isPageOld = [404, 409].includes(response?.status)
  if (!answer.problem || isPageOld) return answer
  // An error status keeps the page as it is. Loading it again would fail too, and lose unsaved text.
  return data(answer, { status: response?.status === 422 ? 422 : 503 })
}

// The same for forms with a lot of typing. When the login has ended, the page and its text stay,
// and the person signs in on another tab.
export async function saveForm(method, path, body) {
  const response = await send(method, path, body)
  const answer = isSignedOut(response)
    ? { problem: 'Not saved, because you were signed out.', isSignedOut: true }
    : { problem: await problemIn(response) }
  return answer.problem ? data(answer, { status: 503 }) : answer
}

// Gives { slug } of the new project, or { problem }.
export async function createProject(fields) {
  const response = await send('POST', '/projects', fields)
  if (response) checkLogin(response, window.location)
  const problem = await problemIn(response)
  return problem ? { problem } : (await response.json()).data
}

const uploadProblem = (response) =>
  isSignedOut(response) ? 'Not saved, because you were signed out.' : problemIn(response)

// Sends a file outside a page's clientAction, and gives `problem` in the same way.
export const uploadForm = async (path, form) => uploadProblem(await send('POST', path, form))

// Sends a picture that is not shown anywhere yet. Gives { picture } or { problem }.
export async function uploadPicture(form) {
  const response = await send('POST', '/pictures', form)
  const problem = await uploadProblem(response)
  return problem ? { problem } : { picture: (await response.json()).data }
}

// Only pages of the panel, so a link to the login page cannot send anybody elsewhere.
export function nextPage(request) {
  const next = new URL(request.url).searchParams.get('next') ?? ''
  return /^\/admin(?=$|[/?])(?!\/login)/.test(next) ? next : '/admin'
}

export const adminMeta = (title) => () => [
  { title: `${title} | Indigo Landmark admin` },
  { name: 'robots', content: 'noindex' },
]
