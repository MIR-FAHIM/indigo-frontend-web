const buildUrl = import.meta.env.VITE_API_URL

// The build asks Laravel at its full address. Visitors ask through the website's own domain, so a
// finished website holds no address of the computer that built it.
const apiUrl = import.meta.env.SSR ? buildUrl : '/api/v1'

// Without an API address, pages read from src/sample-data.
export const usesSampleData = !buildUrl

// Things change between builds, so pages ask the API again in the visitor's browser.
// If the API cannot be reached, they keep the page as it was built.
export async function latest(load, serverLoader) {
  if (usesSampleData) return serverLoader()
  return load().catch(() => serverLoader())
}

export async function apiGet(path) {
  const response = await fetch(`${apiUrl}${path}`, { headers: { Accept: 'application/json' } }).catch((cause) => {
    throw new Error(`No answer from the API at ${apiUrl}. Is Laravel running?`, { cause })
  })
  if (!response.ok) {
    const error = new Error(`GET ${path} failed with HTTP ${response.status}`)
    error.status = response.status
    throw error
  }
  const { data } = await response.json()
  return data
}

export async function apiPost(path, body) {
  const response = await fetch(`${apiUrl}${path}`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    keepalive: true, // finish even when the phone switches to another app
  })
  if (!response.ok) throw new Error(`POST ${path} failed with HTTP ${response.status}`)
}
