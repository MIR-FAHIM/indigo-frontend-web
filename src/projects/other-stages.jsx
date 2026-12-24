import { AddressPlate } from '../components/address-plate.jsx'
import { ButtonLink } from '../components/button.jsx'
import { SampleTag } from '../components/notes.jsx'
import { ProjectVisual } from './project-visual.jsx'

const looks = {
  handed_over: { ground: 'bg-night border-b border-white/15', side: 'lg:ml-auto', words: 'text-mist', tag: 'night' },
  planned: { ground: 'blueprint bg-indigo', side: 'lg:mr-auto', words: 'text-white', tag: 'indigo' },
}

function Building({ project, action, look }) {
  return (
    <article className="flex flex-col">
      <ProjectVisual
        project={project}
        sizes="(min-width: 1024px) 36rem, 62vw"
        drawingClassName="mx-auto h-[22rem] lg:h-[27rem]"
        pictureClassName="h-[22rem] w-full lg:h-[27rem]"
      />
      <div className="mt-8 border-t border-white/25 pt-6">
        <h3 className="flex flex-wrap items-center gap-x-4 gap-y-2 text-3xl leading-tight font-semibold">
          {project.name}
          {project.is_sample && <SampleTag tone={look.tag}>Sample project</SampleTag>}
        </h3>
        <p className={`mt-3 max-w-lg text-lg leading-normal lg:min-h-[5.1rem] ${look.words}`}>{project.summary}</p>
        {project.address && <AddressPlate address={project.address} tone="night" className="mt-5" />}
        <div className="mt-6">
          <ButtonLink to={`/projects/${project.slug}`} look="leaf">
            {action}
          </ButtonLink>
        </div>
      </div>
    </article>
  )
}

// Finished buildings and plans next to each other: the end and the beginning of our work.
export function OtherStages({ groups }) {
  return (
    <div className="grid lg:grid-cols-2">
      {groups.map(({ key, label, intro, empty, action, projects }) => (
        <section key={key} id={key} className={`on-night text-white ${looks[key].ground}`}>
          <div className={`px-[clamp(1.25rem,4vw,3rem)] py-16 lg:max-w-[41rem] lg:py-24 ${looks[key].side}`}>
            <h2 className="display text-5xl">{label}</h2>
            <p className={`mt-4 text-lg ${looks[key].words}`}>{projects.length > 0 ? intro : empty}</p>
            <div className="mt-10 grid gap-16">
              {projects.map((project) => (
                <Building key={project.id} project={project} action={action} look={looks[key]} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
