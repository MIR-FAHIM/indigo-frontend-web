import { Link } from 'react-router'
import { SampleTag } from '../components/notes.jsx'
import { Picture } from '../components/picture.jsx'
import { longDate } from '../config/dates.js'

export function NewsList({ items }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((story) => (
        <li key={story.id} className="group relative grid grid-cols-1 gap-x-10 gap-y-4 py-7 sm:grid-cols-[13rem_minmax(0,1fr)] sm:items-center">
          {story.image && (
            <div className="aspect-3/2 overflow-hidden bg-sky">
              <Picture
                image={story.image}
                sizes="(min-width: 640px) 13rem, 90vw"
                className="size-full transition-transform duration-700 ease-settle group-hover:scale-105"
              />
            </div>
          )}
          <div className="break-words sm:col-start-2">
            <h3 className="text-2xl leading-tight font-semibold">
              <Link to={`/media/${story.slug}`} className="after:absolute after:inset-0 group-hover:text-indigo">
                {story.title}
              </Link>
            </h3>
            <p className="mt-2 max-w-2xl text-lg leading-normal">{story.excerpt}</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-muted">
              {[story.project?.name, longDate(story.published_on)].filter(Boolean).join(', ')}
              {story.is_sample && <SampleTag>Sample</SampleTag>}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
