import { Link } from 'react-router'
import { AddressPlate } from '../components/address-plate.jsx'
import { Icon } from '../components/icon.jsx'
import { countAvailable } from '../config/project-status.js'
import { GrowingPicture } from './growing-picture.jsx'

const facts = ({ flat_size_sqft: size, bedrooms, bathrooms }) =>
  [size && `${size.toLocaleString('en')} sq ft`, bedrooms && `${bedrooms} bedrooms`, bathrooms && `${bathrooms} bathrooms`]
    .filter(Boolean)
    .join(', ')

export function OngoingCard({ project }) {
  const { name, slug, address, flats } = project
  return (
    <article>
      <GrowingPicture project={project} />
      <div className="group relative mt-6 border-t border-line pt-5">
        <h3 className="display text-3xl text-indigo">
          <Link to={`/projects/${slug}`} className="after:absolute after:inset-0">
            {name}
          </Link>
        </h3>
        <p className="mt-1.5 text-muted">{facts(project)}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
          {address && <AddressPlate address={address} />}
          {flats.length > 0 && (
            <p className="leading-snug">
              <strong className="font-semibold">
                {countAvailable(flats)} of {flats.length}
              </strong>
              <br />
              homes available
            </p>
          )}
        </div>
        <p className="mt-4 flex items-center gap-2.5 font-semibold text-indigo underline-offset-4 group-hover:underline">
          See this building
          <Icon name="arrow" className="-mt-1 size-5" />
        </p>
      </div>
    </article>
  )
}
