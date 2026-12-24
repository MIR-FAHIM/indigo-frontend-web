import { AddressPlate } from '../components/address-plate.jsx'
import { ButtonLink } from '../components/button.jsx'
import { SampleTag } from '../components/notes.jsx'
import { IdeaBuilder } from './idea-builder.jsx'
import { Location } from './location.jsx'
import { SectionTitle } from './section-title.jsx'

export function PlannedProject({ project }) {
  const { name, summary, address, concept } = project
  return (
    <>
      <header className="bg-sky">
        <div className="wrap grid gap-x-12 gap-y-8 pt-12 pb-14 lg:grid-cols-12 lg:items-end lg:py-24">
          <div className="lg:col-span-7">
            <p className="flex flex-wrap items-center gap-3 font-semibold text-leaf-dark">
              Planned project
              {project.is_sample && <SampleTag>Sample project</SampleTag>}
            </p>
            <h1 className="display mt-2 text-[clamp(2.9rem,7vw,5.6rem)] text-indigo">{name}</h1>
            {address && <AddressPlate address={address} className="mt-7" />}
          </div>
          <div className="lg:col-span-5">
            <p className="text-xl leading-normal">{summary}</p>
            <ButtonLink to="#shape" className="mt-6">
              Shape this building
            </ButtonLink>
          </div>
        </div>
      </header>
      <IdeaBuilder key={project.slug} project={project} />
      {concept.length > 0 && (
        <section className="wrap grid gap-x-16 gap-y-8 py-16 lg:grid-cols-12 lg:py-24">
          <SectionTitle sample={project.is_sample} className="lg:col-span-5">
            What we have in mind so far
          </SectionTitle>
          <dl className="grid gap-6 lg:col-span-7">
            {concept.map(({ title, text }) => (
              <div key={title}>
                <dt className="text-2xl leading-snug font-semibold">{title}</dt>
                <dd className="mt-1 text-lg text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {address && <Location project={project} />}
    </>
  )
}
