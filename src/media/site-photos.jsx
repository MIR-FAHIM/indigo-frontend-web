import { useRef } from 'react'
import { BuildingDrawing } from '../components/building-drawing.jsx'
import { SampleTag } from '../components/notes.jsx'
import { Picture } from '../components/picture.jsx'
import { PictureViewer } from '../components/picture-viewer.jsx'
import { longDate } from '../config/dates.js'

// Photos from the building site, oldest first. A drawing stands in where there is no photo yet.
export function SitePhotos({ items }) {
  const viewer = useRef(null)
  const photos = items.filter(({ image }) => image)
  return (
    <>
      <ul className="relative -mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:scroll-px-0 sm:px-0 lg:gap-5">
        {items.map((item) => (
          <li key={item.id} className="w-60 shrink-0 snap-start lg:w-72">
            {item.image ? (
              <button
                type="button"
                onClick={() => viewer.current.open(photos.indexOf(item))}
                className="block aspect-4/5 w-full cursor-zoom-in overflow-hidden bg-sky"
              >
                <Picture image={item.image} sizes="18rem" className="size-full" />
                <span className="sr-only">Open full screen</span>
              </button>
            ) : (
              <div className="flex aspect-4/5 items-end justify-center bg-sky px-4 pt-4">
                <BuildingDrawing
                  floors={item.project.floors}
                  built={item.floors_built}
                  label={`Drawing in place of a photo: ${item.title}`}
                  className="h-full"
                />
              </div>
            )}
            <h3 className="mt-3 text-xl leading-tight font-semibold">{item.title}</h3>
            <p className="mt-1 text-muted">
              {[item.project.name, longDate(item.taken_on)].filter(Boolean).join(', ')}
            </p>
            {item.is_sample && <SampleTag className="mt-2">Sample</SampleTag>}
          </li>
        ))}
      </ul>
      {photos.length > 0 && <PictureViewer ref={viewer} images={photos.map(({ image }) => image)} />}
    </>
  )
}
