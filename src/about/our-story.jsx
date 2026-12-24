import { SampleTag } from '../components/notes.jsx'
import { history, story } from '../config/company.js'
import { site } from '../config/site.js'

export function OurStory() {
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-12">
        <h2 className="display text-6xl text-indigo lg:col-span-5 lg:text-8xl">Since {site.established}</h2>
        <div className="grid max-w-2xl gap-5 text-xl leading-relaxed lg:col-span-7">
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <ol className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-3 lg:mt-20">
        {history.map(({ when, title, text, is_sample: isSample }) => (
          <li key={title} className={`border-t-4 pt-4 ${isSample ? 'border-dashed border-line' : 'border-leaf'}`}>
            <p className={`display text-3xl ${isSample ? 'text-muted' : 'text-indigo'}`}>{when}</p>
            <h3 className="mt-3 text-xl leading-tight font-semibold">{title}</h3>
            <p className="mt-1.5 text-muted">{text}</p>
            {isSample && <SampleTag className="mt-3">Sample</SampleTag>}
          </li>
        ))}
      </ol>
    </section>
  )
}
