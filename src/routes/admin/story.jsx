import { Link, redirect, useSearchParams } from 'react-router'
import { adminGet, adminMeta, saveForm } from '../../admin/client.js'
import { DeleteStory, StoryForm } from '../../admin/story-form.jsx'
import { ButtonLink } from '../../components/button.jsx'
import { Icon } from '../../components/icon.jsx'

export const meta = adminMeta('Story')

export const clientLoader = ({ request }) => adminGet(request, '/news')

// A new story and a deleted one lead back to the list.
export async function clientAction({ request }) {
  const { method, path, body } = await request.json()
  const answer = await saveForm(method, path, body)
  return method !== 'PATCH' && answer.problem === null ? redirect('/admin/news') : answer
}

// The address says which story: ?story=7. Without one it is a new story.
export default function Story({ loaderData: { stories, projects } }) {
  const id = useSearchParams()[0].get('story')
  const story = stories.find((item) => String(item.id) === id && !item.is_sample)

  if (id && !story) {
    return (
      <>
        <h1 className="display text-4xl text-indigo lg:text-5xl">Not found</h1>
        <p className="mt-4 text-lg">This story is not there any more.</p>
        <ButtonLink to="/admin/news" className="mt-6">
          See all news
        </ButtonLink>
      </>
    )
  }

  return (
    <div className="max-w-3xl">
      <Link to="/admin/news" className="-mt-2 mb-3 inline-flex min-h-12 items-center gap-2 font-semibold text-indigo">
        <Icon name="back" className="-mt-1 size-5" />
        All news
      </Link>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <h1 className="display text-4xl text-indigo lg:text-5xl">{story ? 'Change a story' : 'Write a story'}</h1>
        {story?.is_published && (
          <ButtonLink href={`${window.location.origin}/media/${story.slug}`} look="outline">
            See its page
          </ButtonLink>
        )}
      </div>
      <StoryForm key={story?.id ?? 'new'} story={story} projects={projects} />
      {story && <DeleteStory story={story} />}
    </div>
  )
}
