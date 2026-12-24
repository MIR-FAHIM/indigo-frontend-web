import { useId, useState } from 'react'
import { ButtonLink } from '../components/button.jsx'
import { plotSize, plotSizes, sideOf } from '../config/land-options.js'
import { whatsappLink } from '../config/site.js'
import { PlotDrawing } from './plot-drawing.jsx'

export function LandWanted({ projects }) {
  const [katha, setKatha] = useState(plotSizes.start)
  const sliderId = useId()
  const example = projects.find((project) => project.plot_size_katha)
  const size = plotSize(katha)
  const feet = Math.round(sideOf(katha))

  return (
    <section className="bg-leaf text-night">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5 lg:self-end">
          <h2 className="display text-5xl lg:text-6xl">Own a plot in Uttara?</h2>
          <p className="mt-5 max-w-lg text-xl leading-normal">
            We are looking for land to build on together with its owner. Set the size of your plot, then draw the rest.
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-1">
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
            <p className="mt-1">
              {size.sqft}. As a square, {size.isLargest ? 'at least' : 'about'} {feet} by {feet} feet.
            </p>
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

        <figure className="row-start-2 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
          <PlotDrawing
            katha={katha}
            neighbour={example}
            label={`Drawing of a plot of ${size.words}${example ? `, next to ${example.name}` : ''}`}
          />
          {example && (
            <figcaption className="mt-4 text-base leading-snug sm:text-right">
              Left: {example.name}, {example.floors} homes on {example.plot_size_katha} katha. A simple drawing, to the
              same scale.
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
