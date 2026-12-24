import { useState } from 'react'
import { AddressPlate } from '../components/address-plate.jsx'
import { Gallery } from '../components/gallery.jsx'
import { ButtonLink } from '../components/button.jsx'
import { FlatPanel, FloorPicture } from '../components/floor-picker.jsx'
import { startingFloor } from '../components/nearest-flat.js'
import { SampleTag } from '../components/notes.jsx'
import { Picture } from '../components/picture.jsx'
import { countAvailable } from '../config/project-status.js'
import { whatsappLink } from '../config/site.js'
import { ConstructionProgress } from './construction-progress.jsx'
import { DesignDetails } from './design-details.jsx'
import { Location } from './location.jsx'
import { ProjectFacts } from './project-facts.jsx'
import { SectionTitle } from './section-title.jsx'

function FloorSection({ project }) {
  const { flats } = project
  const [floor, setFloor] = useState(() => startingFloor(project))
  const pick = (_, next) => setFloor(next)
  return (
    <section id="floors" className="on-night bg-night text-white">
      <div className="wrap grid gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:py-24">
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1">
          <SectionTitle tone="night" sample={project.sample_fields.includes('flats') && 'Sample availability'}>
            {countAvailable(flats)} of {flats.length} flats available
          </SectionTitle>
          <p className="mt-4 text-xl text-mist">Tap a floor in the picture to see it.</p>
        </div>
        <div className="-mx-5 sm:mx-0 lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <FloorPicture project={project} floor={floor} onPick={pick} />
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FlatPanel project={project} floor={floor} onPick={pick} />
        </div>
      </div>
    </section>
  )
}

export function OngoingProject({ project }) {
  const { name, summary, address, flats, floor_picture: floorPicture } = project
  const canPickFloor = flats.length > 0 && floorPicture

  return (
    <>
      <header className="bg-sky">
        <div className="wrap grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="pt-12 lg:col-span-7 lg:self-center lg:py-16">
            <p className="flex flex-wrap items-center gap-3 font-semibold text-leaf-dark">
              Ongoing project
              {project.sample_fields.includes('status') && <SampleTag>Sample status</SampleTag>}
            </p>
            <h1 className="display mt-2 text-[clamp(2.9rem,7vw,5.6rem)] text-indigo">{name}</h1>
            <p className="mt-5 max-w-lg text-xl leading-normal">{summary}</p>
            <AddressPlate address={address} className="mt-7" />
            <div className="mt-8 flex flex-wrap gap-3">
              {canPickFloor && <ButtonLink to="#floors">Pick your floor</ButtonLink>}
              <ButtonLink
                href={whatsappLink(`Hello, I am interested in ${name}. Please send me the details.`)}
                look="outline"
                icon="chat"
              >
                Ask on WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div className="-mx-5 sm:mx-0 lg:col-span-5">
            <Picture
              image={project.cover_image}
              sizes="(min-width: 1024px) 40vw, 66vw"
              priority
              className="aspect-[4/5] size-full lg:max-h-[46rem]"
            />
          </div>
        </div>
      </header>
      <ProjectFacts project={project} />
      {canPickFloor && <FloorSection key={project.slug} project={project} />}
      {project.construction_progress && <ConstructionProgress project={project} />}
      <DesignDetails project={project} />
      {project.images.length > 0 && (
        <section className="wrap py-16 lg:py-24">
          <SectionTitle className="mb-8">Pictures</SectionTitle>
          <Gallery images={project.images} />
        </section>
      )}
      <Location project={project} />
    </>
  )
}
