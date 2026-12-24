import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { BuildingDrawing } from '../components/building-drawing.jsx'

const lot = 'group relative w-[42vw] max-w-72 shrink-0 snap-start sm:w-auto sm:max-w-none sm:flex-1'
const name = 'text-xl leading-tight font-semibold group-hover:underline group-hover:underline-offset-4'

// Our buildings side by side at the same scale, with an empty plot at the end of the road.
// They grow floor by floor when the visitor reaches them.
export function Street({ projects }) {
  const road = useRef(null)
  const [isUp, setIsUp] = useState(true)
  const total = projects.reduce((sum, { homes }) => sum + homes, 0)

  useEffect(() => {
    if (road.current.getBoundingClientRect().top < window.innerHeight) return
    setIsUp(false)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsUp(true)
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(road.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="overflow-hidden bg-sky">
      <div className="wrap pt-16 lg:pt-24">
        <h2 className="display max-w-3xl text-4xl text-indigo lg:text-6xl">
          {projects.length} buildings, {total} homes
        </h2>
        <p className="mt-4 max-w-xl text-xl leading-normal">
          If all our projects stood on one road, it would look like this. There is still room at the end.
        </p>
      </div>
      {/* The road is as high as the names on it (h-22) and runs from edge to edge. */}
      <div
        ref={road}
        className="mt-10 bg-[linear-gradient(to_top,var(--color-night)_5.5rem,transparent_5.5rem)] lg:mt-14"
      >
        <ul className="wrap flex snap-x scroll-px-5 items-end overflow-x-auto [scrollbar-width:none]">
          {projects.map(({ slug, name: title, floors, homes, address }) => (
            <li key={slug} className={lot}>
              <BuildingDrawing
                floors={floors}
                built={isUp ? floors : null}
                label={`Drawing of ${title}, ${floors} floors of homes`}
                className="h-auto w-full"
              />
              <div className="h-22 px-3 pt-4 text-white sm:px-5">
                <h3 className="truncate">
                  <Link to={`/projects/${slug}`} className={`${name} after:absolute after:inset-0`}>
                    {title}
                  </Link>
                </h3>
                <p className="mt-0.5 truncate text-mist">
                  {homes} homes{address && `, Sector ${address.sector}`}
                </p>
              </div>
            </li>
          ))}
          <li className={lot}>
            <BuildingDrawing floors={5} built={null} label="Outline of a building that could stand on your plot" className="h-auto w-full" />
            <div className="h-22 px-3 pt-4 text-white sm:px-5">
              <h3 className="truncate">
                <Link to="/land-wanted#plot" className={`${name} text-leaf after:absolute after:inset-0`}>
                  Your plot?
                </Link>
              </h3>
              <p className="mt-0.5 truncate text-mist">Draw it for us</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}
