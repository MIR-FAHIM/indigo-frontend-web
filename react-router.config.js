import { loadEnv } from 'vite'
import { nothingYet } from './src/config/nothing-yet.js'

// Every page is written to a ready-made HTML file at build time, so Google and
// Facebook can read it and any normal web host can serve it.
async function getSlugs(name) {
  const { VITE_API_URL } = loadEnv('production', process.cwd())
  if (VITE_API_URL) {
    const response = await fetch(`${VITE_API_URL}/${name}`, { headers: { Accept: 'application/json' } }).catch((cause) => {
      throw new Error(`No answer from the API at ${VITE_API_URL}. Is Laravel running?`, { cause })
    })
    if (!response.ok) throw new Error(`Could not load ${name} for the build (HTTP ${response.status})`)
    const { data } = await response.json()
    return data.map(({ slug }) => slug)
  }
  const samples = await import(`./src/sample-data/${name}.js`)
  return samples[name].map(({ slug }) => slug)
}

const orNothingYet = (slugs) => (slugs.length > 0 ? slugs : [nothingYet])

export default {
  appDirectory: 'src',
  ssr: false,
  async prerender({ getStaticPaths }) {
    const [projects, news] = await Promise.all([getSlugs('projects'), getSlugs('news')])
    return [
      ...getStaticPaths(),
      ...orNothingYet(projects).map((slug) => `/projects/${slug}`),
      ...orNothingYet(news).map((slug) => `/media/${slug}`),
    ]
  },
}
