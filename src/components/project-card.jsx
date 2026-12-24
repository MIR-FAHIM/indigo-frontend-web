import { Link } from 'react-router'
import { countAvailable } from '../config/project-status.js'
import { AddressPlate } from './address-plate.jsx'
import { FloorStack } from './floor-stack.jsx'
import { SampleTag } from './notes.jsx'
import { Picture } from './picture.jsx'

// `priority` is for the first card, whose picture is on the screen from the start.
export function ProjectCard({ project, priority }) {
  const { flats } = project
  const available = countAvailable(flats)
  return (
    <article className="group relative flex flex-col">
      <div className="flex gap-2">
        <div className="aspect-[3/4] min-w-0 flex-1 overflow-hidden bg-sky">
          <Picture
            image={project.cover_image}
            sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 60vw"
            priority={priority}
            className="size-full transition-transform duration-700 ease-settle group-hover:scale-[1.03]"
          />
        </div>
        <FloorStack flats={flats} className="w-3.5" />
      </div>
      <h3 className="display mt-5 text-3xl text-indigo">
        <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0">
          {project.name}
        </Link>
      </h3>
      <p className="mt-1.5 text-muted">
        {project.flat_size_sqft.toLocaleString('en')} sq ft, {project.bedrooms} bedrooms, {project.bathrooms} bathrooms
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
        <AddressPlate address={project.address} />
        <div className="grid justify-items-start gap-1.5 leading-none">
          <p>
            <strong className="font-semibold">
              {available} of {flats.length}
            </strong>{' '}
            flats available
          </p>
          {project.sample_fields.includes('flats') && <SampleTag />}
        </div>
      </div>
    </article>
  )
}
