import { Link } from 'react-router'
import { adminGet, adminMeta, saveForm } from '../../admin/client.js'
import { MediaTabs } from '../../admin/media-tabs.jsx'
import { SamplesNote } from '../../admin/samples-note.jsx'
import { ButtonLink } from '../../components/button.jsx'
import { Picture } from '../../components/picture.jsx'
import { longDate } from '../../config/dates.js'

export const meta = adminMeta('News')

export const clientLoader = ({ request }) => adminGet(request, '/news')

export async function clientAction({ request }) {
  const { method, path } = await request.json()
  return saveForm(method, path)
}

function state({ is_published: isPublished, published_on: day }) {
  if (isPublished) return longDate(day)
  return day ? `Waits until ${longDate(day)}` : 'Draft'
}

function Stories({ title, stories }) {
  if (stories.length === 0) return null
  return (
    <section className="mt-9">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {stories.map((story) => (
          <li key={story.id}>
            <Link
              to={`/admin/story?story=${story.id}`}
              className="flex items-center gap-4 py-4 transition-colors hover:text-indigo sm:gap-6"
            >
              <span className="block size-20 shrink-0 overflow-hidden rounded-sm bg-sky">
                {story.image && <Picture image={story.image} sizes="5rem" className="size-full" />}
              </span>
              <span className="min-w-0">
                <span className="line-clamp-2 text-lg leading-snug font-semibold break-words">{story.title}</span>
                <span className="mt-0.5 block leading-snug text-muted">
                  {[state(story), story.project?.name].filter(Boolean).join(', ')}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function News({ loaderData: { stories } }) {
  const own = stories.filter(({ is_sample: isSample }) => !isSample)
  return (
    <div className="max-w-3xl">
      <MediaTabs current="news" />
      <h1 className="display text-4xl text-indigo lg:text-5xl">News</h1>
      <ButtonLink to="/admin/story" icon="plus" className="mt-6">
        Write a story
      </ButtonLink>
      <Stories title="Not on the website yet" stories={own.filter(({ is_published: isPublished }) => !isPublished)} />
      <Stories title="On the website" stories={own.filter(({ is_published: isPublished }) => isPublished)} />
      {own.length === 0 && (
        <p className="mt-8 text-lg text-muted">
          No stories yet. A new floor, a visit day or a family with its keys is a good first one.
        </p>
      )}
      <SamplesNote count={stories.length - own.length} one="story" many="stories" path="/news/samples" />
    </div>
  )
}
