import { useState } from 'react'
import { services } from '../config/company.js'
import { StepList } from '../projects/step-list.jsx'
import { ServiceDrawing } from './service-drawing.jsx'

export function Services() {
  const [active, setActive] = useState(0)
  const { key, title } = services[active]
  return (
    <section id="services" className="on-night bg-night text-white">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-8 py-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:py-24">
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 className="display text-4xl lg:text-6xl">What we do, from plot to plants</h2>
          <p className="mt-4 max-w-xl text-xl leading-normal text-mist">
            Tap a service to see its part of the building.
          </p>
        </div>
        <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <ServiceDrawing
            active={key}
            label={`A building cut open, showing ${title.toLowerCase()}`}
            className="h-auto max-h-[36vh] w-full lg:sticky lg:top-28 lg:max-h-[76vh]"
          />
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <StepList steps={services} active={active} onPick={setActive} tone="night" />
          <p className="mt-6 max-w-xl text-lg text-mist">
            We also design offices and single houses, and renovate older buildings.
          </p>
        </div>
      </div>
    </section>
  )
}
