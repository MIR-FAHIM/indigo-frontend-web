import { useId, useState } from 'react'
import { ButtonLink } from '../components/button.jsx'
import { Picture } from '../components/picture.jsx'
import { clock } from '../config/clock.js'

const start = 16 * 60 // 4 pm
const hours = 3

// Two pictures from exactly the same spot. The slider lets the dusk come down from the sky.
export function DayToEvening({ item, project }) {
  const id = useId()
  const [dusk, setDusk] = useState(40)
  // The soft edge starts above the picture and ends below it.
  const edge = dusk * 1.6 - 30
  const mask = `linear-gradient(to bottom, #000 ${edge - 30}%, transparent ${edge + 30}%)`
  const time = clock(start + Math.round((dusk * hours * 60) / 1000) * 10)

  return (
    <section className="on-night overflow-hidden bg-night text-white">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-7 py-14 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:py-24">
        <h2 className="display text-4xl lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:text-6xl">
          Stay until the evening
        </h2>
        <div className="relative mx-auto aspect-2/3 h-[min(56vh,40rem)] lg:col-span-6 lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:h-[min(80vh,46rem)]">
          <Picture image={item.image} sizes="(min-width: 1024px) 31rem, 60vw" priority className="size-full" />
          <Picture
            image={item.evening_image}
            sizes="(min-width: 1024px) 31rem, 60vw"
            className="absolute inset-0 size-full"
            style={{ maskImage: mask, WebkitMaskImage: mask }}
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-3">
          <div className="max-w-lg">
            <label htmlFor={id} className="flex items-baseline justify-between gap-4 text-xl font-semibold">
              {project.name} at
              <output htmlFor={id} className="display text-3xl whitespace-nowrap">
                {time}
              </output>
            </label>
            <input
              id={id}
              type="range"
              min="0"
              max="100"
              value={dusk}
              onChange={(event) => setDusk(Number(event.target.value))}
              aria-valuetext={time}
              className="slider mt-2 w-full [--thumb:var(--color-leaf)]"
            />
          </div>
          <p className="mt-2 max-w-lg text-xl leading-normal text-mist">
            One corner of Sector {project.address.sector}, from daylight to dusk. Pull the slider and watch the sky.
          </p>
          <ButtonLink to={`/projects/${project.slug}`} look="night" className="mt-7">
            See this building
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
