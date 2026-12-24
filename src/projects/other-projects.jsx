import { Link } from 'react-router'
import { Picture } from '../components/picture.jsx'
import { statusLabel } from '../config/project-status.js'
import { SectionTitle } from './section-title.jsx'

const statusAndSector = ({ status, address }) => `${statusLabel(status)}, Sector ${address.sector}`

// `describe` writes the line under each name.
export function OtherProjects({ projects, title = 'See our other buildings', describe = statusAndSector }) {
  if (projects.length === 0) return null
  return (
    <section className="wrap py-16 lg:py-24">
      <SectionTitle>{title}</SectionTitle>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.slug} className="group relative flex items-center gap-5">
            <div className="h-36 w-28 shrink-0 overflow-hidden bg-sky">
              <Picture
                image={project.cover_image}
                sizes="7rem"
                className="size-full transition-transform duration-700 ease-settle group-hover:scale-105"
              />
            </div>
            <div>
              <h3 className="display text-2xl text-indigo">
                <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0">
                  {project.name}
                </Link>
              </h3>
              <p className="mt-1 text-muted">{describe(project)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
