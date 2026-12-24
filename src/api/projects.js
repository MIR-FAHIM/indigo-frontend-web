import { apiGet, usesSampleData } from './client.js'

// The footer, the page and its meta tags can ask at the same moment, and share one answer.
let answer = null
function askForProjects() {
  answer ??= apiGet('/projects').finally(() => {
    answer = null
  })
  return answer
}

export async function getProjects() {
  if (!usesSampleData) return askForProjects()
  const { projects } = await import('../sample-data/projects.js')
  return projects
}

// Leaves out the invented projects that only show how a page type looks.
export async function getRealProjects() {
  const projects = await getProjects()
  return projects.filter(({ is_sample: isSample }) => !isSample)
}

// Resolves to null when no project has this slug.
export async function getProject(slug) {
  if (!usesSampleData) {
    return apiGet(`/projects/${encodeURIComponent(slug)}`).catch((error) => {
      if (error.status === 404) return null
      throw error
    })
  }
  const { projects } = await import('../sample-data/projects.js')
  return projects.find((project) => project.slug === slug) ?? null
}
