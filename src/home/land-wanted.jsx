import { useId, useState } from 'react'
import { ButtonLink } from '../components/button.jsx'
import { plotSize, plotSizes } from '../config/land-options.js'
import { whatsappLink } from '../config/site.js'

// The side of a square plot, as a percentage of the largest one.
const side = (katha) => `${Math.sqrt(katha / plotSizes.max) * 100}%`

export function LandWanted({ projects }) {
  const [katha, setKatha] = useState(plotSizes.start)
  const sliderId = useId()
  const example = projects.find((project) => project.plot_size_katha)
  const size = plotSize(katha)

  return (
    <section className="bg-leaf text-night">
      <div className="wrap grid items-end gap-x-16 gap-y-10 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-6 lg:self-end">
          <h2 className="display text-5xl lg:text-7xl">Own a plot in Uttara?</h2>
          <p className="mt-5 max-w-lg text-xl leading-normal">
            We are looking for land to build on together with its owner. Set the size of your plot, then draw the rest.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-1">
          <div className="max-w-lg">
            <label htmlFor={sliderId} className="flex items-baseline justify-between gap-4 text-lg font-semibold">
              My plot is
              <output htmlFor={sliderId} className="display text-4xl whitespace-nowrap">
                {size.label}
              </output>
            </label>
            <input
              id={sliderId}
              type="range"
              min={plotSizes.min}
              max={plotSizes.max}
              step={plotSizes.step}
              value={katha}
              onChange={(event) => setKatha(Number(event.target.value))}
              aria-valuetext={size.words}
              className="slider mt-2 w-full"
            />
            <p className="mt-1">{size.sqft}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to={`/land-wanted?katha=${katha}#plot`} look="dark">
              Draw my {size.label} plot
            </ButtonLink>
            <ButtonLink
              href={whatsappLink('Hello, I own a plot of land and would like to talk about building on it.')}
              look="darkOutline"
              icon="chat"
            >
              Just ask on WhatsApp
            </ButtonLink>
          </div>
        </div>

        {/* The plot drawn to scale, next to one of our own. */}
        <figure className="row-start-2 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1">
          <div className="mx-auto w-full max-w-md">
            <div className="relative aspect-square">
              <div
                className="absolute bottom-0 left-0 bg-white transition-[width,height] duration-300 ease-settle"
                style={{ width: side(katha), height: side(katha) }}
              >
                <span className="absolute bottom-full left-0 mb-1 font-semibold whitespace-nowrap">Your plot</span>
              </div>
              {example && (
                <div
                  className="absolute bottom-0 left-0 border-2 border-dashed border-night"
                  style={{ width: side(example.plot_size_katha), height: side(example.plot_size_katha) }}
                />
              )}
            </div>
            <div className="h-9 bg-night" aria-hidden="true">
              <div className="h-1/2 border-b-2 border-dashed border-white/70" />
            </div>
          </div>
          {example && (
            <figcaption className="mx-auto mt-3 flex w-full max-w-md items-center gap-2.5">
              <span className="-mt-1 size-4 shrink-0 border-2 border-dashed border-night" aria-hidden="true" />
              {example.name} stands on {example.plot_size_katha} katha. Drawn to the same scale.
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
