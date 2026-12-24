import { useState } from 'react'
import { Picture } from '../components/picture.jsx'
import { framing, shape } from './framing.js'
import { SectionTitle } from './section-title.jsx'
import { StepList } from './step-list.jsx'

const whole = { x: 0.5, y: 0.5, zoom: 1 }

// The building's design, detail by detail: pick one and the picture moves in on it.
function FeatureExplorer({ project }) {
  const features = project.architecture_features
  const [active, setActive] = useState(null)
  const front = features[0].image
  const pictures = [...new Map(features.map(({ image }) => [image.src, image])).values()]
  const shown = features[active]?.image ?? front

  return (
    <section className="bg-sky">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-8 py-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:py-24">
        <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:self-end">
          <SectionTitle sample={project.is_sample}>Look closer at the design</SectionTitle>
          <p className="mt-3 text-lg text-muted">Tap a detail to move in on it.</p>
        </div>

        <div className="-mx-5 sm:mx-0 lg:col-span-6 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="relative overflow-hidden bg-night" style={{ aspectRatio: `1 / ${shape}` }}>
            {pictures.map((image) => {
              const isShown = image.src === shown.src
              const focus = isShown && active !== null ? features[active].focus : whole
              return (
                <div
                  key={image.src}
                  aria-hidden={!isShown}
                  className={`absolute top-1/2 left-1/2 origin-top-left transition-[transform,opacity] duration-700 ease-settle ${isShown ? '' : 'opacity-0'}`}
                  style={framing({ image, focus })}
                >
                  <Picture image={image} sizes="(min-width: 1024px) 80vw, 120vw" className="h-auto w-full" />
                  {image === front &&
                    features.map(
                      (feature, index) =>
                        feature.image === front && (
                          <button
                            key={feature.title}
                            type="button"
                            tabIndex={-1}
                            aria-hidden="true"
                            onClick={() => setActive(index)}
                            className={`absolute grid size-12 -translate-1/2 cursor-pointer place-items-center transition-opacity ${active === null ? '' : 'pointer-events-none opacity-0'}`}
                            style={{ left: `${feature.focus.x * 100}%`, top: `${feature.focus.y * 100}%` }}
                          >
                            <span className="size-5 rounded-full border-3 border-white bg-leaf shadow-[0_0_0_6px_rgb(21_27_69/0.35)]" />
                          </button>
                        ),
                    )}
                </div>
              )
            })}
            <button
              type="button"
              onClick={() => setActive(null)}
              className={`absolute bottom-3 left-3 min-h-11 rounded-sm bg-night/90 px-4 pt-0.5 font-semibold text-white transition-opacity hover:bg-night ${active === null ? 'invisible opacity-0' : ''}`}
            >
              Show the whole building
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <StepList steps={features} active={active} onPick={setActive} />
        </div>
      </div>
    </section>
  )
}

// The same information for a project that has no pictures of its details yet.
function FeatureList({ project }) {
  return (
    <section className="bg-sky">
      <div className="wrap py-16 lg:py-24">
        <SectionTitle sample={project.is_sample}>How it was designed</SectionTitle>
        <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:mt-10">
          {project.architecture_features.map(({ title, text }) => (
            <div key={title} className="border-t border-line pt-4">
              <dt className="text-xl font-semibold">{title}</dt>
              <dd className="mt-1 max-w-md text-muted">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function DesignDetails({ project }) {
  const features = project.architecture_features
  if (features.length === 0) return null
  const hasPictures = features.every(({ image, focus }) => image && focus)
  return hasPictures ? <FeatureExplorer key={project.slug} project={project} /> : <FeatureList project={project} />
}
