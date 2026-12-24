import { BuildingDrawing } from '../components/building-drawing.jsx'
import { SectionTitle } from './section-title.jsx'

const states = {
  done: { label: 'Done', mark: 'border-indigo bg-indigo' },
  now: { label: 'Working on it now', mark: 'border-leaf bg-leaf' },
  next: { label: 'Still to come', mark: 'border-indigo/40' },
}

export function ConstructionProgress({ project }) {
  const { floors, construction_progress: progress, sample_fields } = project
  const { floors_built: built, stages } = progress
  const title = built >= floors ? `All ${floors} floors are up` : `${built} of ${floors} floors are up`

  return (
    <section className="wrap grid grid-cols-1 gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:py-24">
      <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
        <div className="bg-sky px-4 pt-8">
          <BuildingDrawing
            floors={floors}
            built={built}
            label={`Drawing of ${project.name}. ${title}.`}
            className="mx-auto max-h-[36rem] w-full"
          />
        </div>
        <p className="mt-3 text-base text-muted">A simple drawing, not the real design. Dashed floors are not built yet.</p>
      </div>
      <SectionTitle
        sample={sample_fields.includes('construction_progress') && 'Sample progress'}
        className="row-start-1 lg:col-span-7 lg:col-start-6 lg:self-end"
      >
        {title}
      </SectionTitle>
      <ol className="divide-y divide-line border-y border-line lg:col-span-7 lg:col-start-6">
        {stages.map(({ name, text, status }) => (
          <li key={name} className="flex gap-4 py-4">
            <span aria-hidden="true" className={`mt-1 size-4 shrink-0 border-2 ${states[status].mark}`} />
            <div className="flex-1 sm:flex sm:justify-between sm:gap-6">
              <div>
                <h3 className="text-xl leading-tight font-semibold">{name}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
              <p className={`shrink-0 font-medium ${status === 'now' ? 'text-leaf-dark' : 'text-muted'}`}>
                {states[status].label}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
