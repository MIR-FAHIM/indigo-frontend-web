import { ButtonLink } from '../components/button.jsx'
import { SampleTag } from '../components/notes.jsx'
import { Picture } from '../components/picture.jsx'
import { longDate } from '../config/dates.js'

// A news story as visitors read it. `project` is the building it is about, or null.
export function StoryArticle({ story, project }) {
  return (
    <article>
      <header className="bg-sky">
        <div className="wrap pt-12 pb-12 lg:pt-20 lg:pb-16">
          <p className="flex flex-wrap items-center gap-3 font-semibold text-leaf-dark">
            {['News', longDate(story.published_on)].filter(Boolean).join(', ')}
            {story.is_sample && <SampleTag>Sample story</SampleTag>}
          </p>
          <h1 className="display mt-3 max-w-4xl text-4xl break-words text-indigo sm:text-5xl lg:text-6xl">{story.title}</h1>
        </div>
      </header>
      <div className="wrap grid gap-x-16 gap-y-8 py-12 lg:grid-cols-12 lg:py-20">
        <div className="min-w-0 break-words lg:order-2 lg:col-span-7">
          <p className="text-2xl leading-snug font-semibold">{story.excerpt}</p>
          <div className="mt-6 grid max-w-2xl gap-5 text-xl leading-relaxed whitespace-pre-line">
            {story.body.map((paragraph, index) => (
              <p key={`${index} ${paragraph}`}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {project && <ButtonLink to={`/projects/${project.slug}`}>See {project.name}</ButtonLink>}
            <ButtonLink to="/media#news" look="outline">
              All news
            </ButtonLink>
          </div>
        </div>
        {story.image && (
          <div className="lg:col-span-5">
            <Picture
              image={story.image}
              sizes="(min-width: 1024px) 40vw, 60vw"
              className="h-auto max-h-[80vh] w-full bg-sky"
              priority
            />
          </div>
        )}
      </div>
    </article>
  )
}
