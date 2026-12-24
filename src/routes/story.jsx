import { data, redirect } from 'react-router'
import { usesSampleData } from '../api/client.js'
import { getNews } from '../api/media.js'
import { getRealProjects } from '../api/projects.js'
import { pageMeta } from '../config/meta.js'
import { nothingYet } from '../config/nothing-yet.js'
import { StoryArticle } from '../media/story-article.jsx'

export const meta = ({ loaderData, params }) =>
  loaderData
    ? pageMeta({
        title: loaderData.story.title,
        description: loaderData.story.excerpt,
        path: `/media/${params.slug}`,
        image: loaderData.story.image,
        type: 'article',
        hidden: loaderData.story.is_sample,
      })
    : []

async function load(slug) {
  const [news, projects] = await Promise.all([getNews(), getRealProjects()])
  const story = news.find((item) => item.slug === slug) ?? null
  const project = projects.find((item) => item.slug === story?.project_slug)
  return { story, project: project ? { slug: project.slug, name: project.name } : null }
}

function orNotFound(page) {
  if (!page.story) throw data(null, { status: 404 })
  return page
}

export async function loader({ params }) {
  if (params.slug === nothingYet) throw redirect('/media')
  return orNotFound(await load(params.slug))
}

export async function clientLoader({ params, serverLoader }) {
  if (usesSampleData) return serverLoader()
  return orNotFound(await load(params.slug).catch(() => serverLoader()))
}
clientLoader.hydrate = true

export default function Story({ loaderData }) {
  return <StoryArticle {...loaderData} />
}
