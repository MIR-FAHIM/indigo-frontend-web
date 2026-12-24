import { useId, useState } from 'react'
import { BuildingDrawing } from '../components/building-drawing.jsx'
import { ButtonLink } from '../components/button.jsx'
import { bedroomChoices, flatSizes, ideaFeatures } from '../config/idea-options.js'
import { whatsappLink } from '../config/site.js'
import { Choices } from '../forms/choices.jsx'

const list = new Intl.ListFormat('en-GB')

function describe({ size, bedrooms, wanted }) {
  const flat = `a flat of about ${size.toLocaleString('en')} sq ft with ${bedrooms} bedrooms`
  if (wanted.length === 0) return `${flat}.`
  return `${flat}, in a building with ${list.format(wanted.map(({ phrase }) => phrase))}.`
}

// Visitors shape a planned building and send us what they chose.
export function IdeaBuilder({ project }) {
  const id = useId()
  const [size, setSize] = useState(flatSizes.start)
  const [bedrooms, setBedrooms] = useState(3)
  const [picked, setPicked] = useState(['roof_garden'])
  const wanted = ideaFeatures.filter(({ key }) => picked.includes(key))
  const idea = describe({ size, bedrooms, wanted })
  const sizeText = `${size.toLocaleString('en')} sq ft`
  // 1,200 to 2,400 sq ft becomes a building 0.8 to 1.2 times as wide.
  const spread = 0.8 + (0.4 * (size - flatSizes.min)) / (flatSizes.max - flatSizes.min)

  return (
    <section id="shape" className="on-night bg-indigo text-white">
      <div className="blueprint">
        <div className="wrap gap-x-16 gap-y-8 py-16 lg:grid lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:py-24">
          <div className="lg:col-span-7 lg:col-start-6 lg:self-end">
            <h2 className="display text-4xl lg:text-6xl">Shape this building</h2>
            <p className="mt-4 max-w-xl text-xl leading-normal text-mist">
              Choose what your home needs. The drawing changes as you go.
            </p>
          </div>

          {/* On phones the drawing stays in view under the header while you choose. */}
          <div className="sticky top-18 z-5 -mx-[clamp(1.25rem,4vw,3rem)] mt-6 border-b border-white/25 bg-indigo py-3 lg:static lg:mx-0 lg:mt-0 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:border-0 lg:bg-transparent lg:py-0">
            <div className="lg:sticky lg:top-28">
              <BuildingDrawing
                floors={project.floors}
                look="plan"
                bedrooms={bedrooms}
                spread={spread}
                features={picked}
                measure={sizeText}
                label={`Drawing of your idea: ${idea}`}
                className="mx-auto h-[min(40vh,26rem)] lg:h-[min(76vh,42rem)]"
              />
            </div>
          </div>

          <form className="mt-8 grid gap-9 lg:mt-0 lg:col-span-7 lg:col-start-6" onSubmit={(event) => event.preventDefault()}>
            <div className="max-w-xl">
              <label htmlFor={`${id}-size`} className="flex items-baseline justify-between gap-4 text-xl font-semibold">
                Flat size
                <output htmlFor={`${id}-size`} className="display text-3xl whitespace-nowrap">
                  {sizeText}
                </output>
              </label>
              <input
                id={`${id}-size`}
                type="range"
                min={flatSizes.min}
                max={flatSizes.max}
                step={flatSizes.step}
                value={size}
                onChange={(event) => setSize(Number(event.target.value))}
                aria-valuetext={sizeText}
                className="slider mt-2 w-full [--thumb:var(--color-leaf)]"
              />
            </div>

            <Choices
              name="bedrooms"
              legend="Bedrooms"
              options={bedroomChoices.map((count) => ({ key: count, label: count }))}
              value={bedrooms}
              onChange={setBedrooms}
              tone="night"
            />
            <Choices
              name="features"
              legend="What should the building have?"
              options={ideaFeatures}
              value={picked}
              onChange={setPicked}
              multiple
              tone="night"
            />

            <div className="border-t border-white/25 pt-7">
              <p className="max-w-xl text-xl leading-normal">
                <span className="font-semibold">Your idea:</span> {idea}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink
                  href={whatsappLink(`Hello, I have an idea for ${project.name}. I would like ${idea}`)}
                  look="leaf"
                  icon="chat"
                >
                  Send my idea
                </ButtonLink>
                <ButtonLink
                  href={whatsappLink(`Hello, please tell me when ${project.name} opens for booking.`)}
                  look="night"
                >
                  Tell me when booking opens
                </ButtonLink>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
