import { AddressPlate } from '../components/address-plate.jsx'
import { Gallery } from '../components/gallery.jsx'
import { SampleTag } from '../components/notes.jsx'
import { DesignDetails } from './design-details.jsx'
import { Location } from './location.jsx'
import { Milestones } from './milestones.jsx'
import { ProjectVisual } from './project-visual.jsx'
import { SectionTitle } from './section-title.jsx'

function Reviews({ project }) {
  const [first, ...others] = project.reviews
  const by = ({ name, detail }) => (
    <figcaption className="mt-5 text-lg">
      <span className="font-semibold">{name}</span>
      {detail && <span className="text-muted">, {detail}</span>}
    </figcaption>
  )
  return (
    <section className="wrap grid gap-x-16 gap-y-12 py-16 lg:grid-cols-12 lg:py-24">
      <SectionTitle sample={project.is_sample} className="lg:col-span-12">
        What families say
      </SectionTitle>
      <figure className="lg:col-span-7">
        <blockquote className="text-3xl leading-snug font-medium text-indigo lg:text-4xl lg:leading-snug">
          “{first.quote}”
        </blockquote>
        {by(first)}
      </figure>
      {others.length > 0 && (
        <div className="grid content-start gap-8 lg:col-span-5">
          {others.map((review) => (
            <figure key={review.quote} className="border-t border-line pt-6">
              <blockquote className="text-xl leading-normal">“{review.quote}”</blockquote>
              {by(review)}
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}

function ProblemsSolved({ project }) {
  return (
    <section className="bg-sky">
      <div className="wrap py-16 lg:py-24">
        <SectionTitle sample={project.is_sample}>What we solved</SectionTitle>
        <ul className="mt-8 divide-y divide-line border-y border-line lg:mt-10">
          {project.problems_solved.map(({ problem, solution }) => (
            <li key={problem} className="grid gap-x-16 gap-y-4 py-7 lg:grid-cols-2 lg:py-9">
              <div>
                <p className="font-semibold text-brick">The problem</p>
                <h3 className="mt-1 text-2xl leading-snug font-semibold">{problem}</h3>
              </div>
              <div>
                <p className="font-semibold text-leaf-dark">What we did</p>
                <p className="mt-1 text-xl leading-normal">{solution}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Achievements({ project }) {
  return (
    <section className="wrap grid gap-x-16 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
      <SectionTitle sample={project.is_sample} className="lg:col-span-5">
        What we achieved
      </SectionTitle>
      <dl className="grid gap-6 lg:col-span-7">
        {project.achievements.map(({ title, text }) => (
          <div key={title}>
            <dt className="text-2xl leading-snug font-semibold">{title}</dt>
            <dd className="mt-1 text-lg text-muted">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function HandedOverProject({ project }) {
  const { name, summary, address } = project
  return (
    <>
      <header className="on-night bg-night text-white">
        <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="pt-12 lg:col-span-7 lg:self-center lg:py-16">
            <p className="flex flex-wrap items-center gap-3 font-semibold text-leaf">
              Handed over
              {project.is_sample && <SampleTag tone="night">Sample project</SampleTag>}
            </p>
            <h1 className="display mt-2 text-[clamp(2.9rem,7vw,5.6rem)]">{name}</h1>
            <p className="mt-5 max-w-lg text-xl leading-normal text-mist">{summary}</p>
            {address && <AddressPlate address={address} tone="night" className="mt-7" />}
          </div>
          <div className="lg:col-span-5 lg:self-end">
            <ProjectVisual
              project={project}
              priority
              sizes="(min-width: 1024px) 40vw, 66vw"
              drawingClassName="mx-auto h-[26rem] lg:mt-10 lg:h-[36rem]"
              pictureClassName="aspect-[4/5] size-full lg:max-h-[46rem]"
            />
          </div>
        </div>
      </header>
      {project.reviews.length > 0 && <Reviews project={project} />}
      {project.problems_solved.length > 0 && <ProblemsSolved project={project} />}
      {project.achievements.length > 0 && <Achievements project={project} />}
      {project.milestones.length > 0 && <Milestones key={project.slug} project={project} />}
      <DesignDetails project={project} />
      {project.images.length > 0 && (
        <section className="wrap py-16 lg:py-24">
          <SectionTitle className="mb-8">Pictures</SectionTitle>
          <Gallery images={project.images} />
        </section>
      )}
      {address && <Location project={project} />}
    </>
  )
}
