import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ButtonLink } from '../components/button.jsx'
import { HeroBuilding } from '../components/hero-building.jsx'
import { Icon } from '../components/icon.jsx'
import { startingFloor } from '../components/nearest-flat.js'
import { SampleTag } from '../components/notes.jsx'
import { useMinuteNow } from '../components/use-minute-now.js'
import { flatStatuses } from '../config/project-status.js'
import { whatsappLink } from '../config/site.js'
import { daylight, startOfDay, sunAt } from '../config/sun.js'
import { LitBuilding } from './lit-building.jsx'
import { skyLight } from './sky-light.js'
import { Sky } from './sky.jsx'
import { TimeRail } from './time-rail.jsx'

// The ready-made page shows a bright morning, until the browser knows what time it is.
const morning = { light: skyLight(40), across: 0.4 }

// The sky over Dhaka: now, or at the time that the visitor has pulled the rail to.
function useSky() {
  const now = useMinuteNow()
  const [chosen, setChosen] = useState(null)
  const day = now === null ? null : startOfDay(now)
  const sun = useMemo(() => (day === null ? null : daylight(day)), [day])
  if (!sun) return morning
  const time = chosen ?? now - day
  return {
    light: skyLight(sunAt(day + time).height),
    across: (time - sun[0]) / (sun[1] - sun[0]),
    rail: { time, sun, isNow: chosen === null, onChange: setChosen, onNow: () => setChosen(null) },
  }
}

function PickedHome({ project, floor, onShow }) {
  const { name, address, flats } = project
  const flat = flats.find((item) => item.floor === floor)
  const { label, swatch } = flatStatuses[flat.status]
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <div aria-live="polite">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-2xl leading-tight font-semibold">
          <span className={`-mt-1 size-4 shrink-0 ring-1 ring-white/50 ${swatch}`} aria-hidden="true" />
          {flat.name}, {label.toLowerCase()}
          {project.sample_fields.includes('flats') && <SampleTag tone="night" />}
        </p>
        <p className="mt-1 text-mist">
          {name}, Sector {address.sector}. {flat.size_sqft.toLocaleString('en')} sq ft
        </p>
      </div>
      <Link
        to="#homes"
        onClick={() => onShow(project, floor)}
        className="inline-flex min-h-11 items-center gap-2.5 pt-0.5 font-semibold underline-offset-4 hover:underline"
      >
        See this home
        <Icon name="down" className="-mt-1 size-5 text-leaf" />
      </Link>
    </div>
  )
}

// A real building under the real sky of Dhaka. `project` is one that is cut free from its own sky;
// without one, `frontPicture` stands in.
export function Opening({ project, frontPicture, hasHomes, onShow }) {
  const { light, across, rail } = useSky()
  const [floor, setFloor] = useState(() => project && startingFloor(project))

  return (
    <section className="on-night relative isolate overflow-hidden text-white">
      <div className="relative">
        <Sky light={light} across={across}>
          <div className="absolute inset-x-0 bottom-0 h-[5.5%] bg-[linear-gradient(to_bottom,#8a8583,#6f6a6b)]">
            <div className="absolute inset-0 bg-[#0d1238] transition-opacity duration-500" style={{ opacity: 0.74 * (1 - light.day) }} />
          </div>
        </Sky>
        <div className="wrap relative grid grid-cols-1 lg:h-[clamp(32rem,calc(100svh-14rem),54rem)] lg:grid-cols-12">
          <div className="pt-12 sm:pt-16 lg:col-span-6 lg:self-center lg:pt-0 lg:pb-[6%]">
            <h1 className="display text-[min(12vw,2.9rem)] sm:text-[clamp(2.9rem,6.2vw,5.6rem)]">One home on every floor</h1>
            <p className="mt-6 max-w-lg text-xl leading-normal">
              We build apartment buildings in Uttara, Dhaka, where your flat has the whole floor to itself, with light
              and planted balconies around it.
            </p>
            <div className="mt-8 grid gap-3 min-[440px]:flex">
              {hasHomes ? (
                <ButtonLink to="#homes" look="leaf">
                  Find your home
                </ButtonLink>
              ) : (
                <ButtonLink to="/projects" look="leaf">
                  See our projects
                </ButtonLink>
              )}
              <ButtonLink
                href={whatsappLink('Hello, I would like to know more about your flats.')}
                look="night"
                icon="chat"
                className="bg-night/30"
              >
                Ask on WhatsApp
              </ButtonLink>
            </div>
          </div>
          <div className="relative lg:col-span-6">
            {project ? (
              <div className="relative -mx-5 -mb-[8vw] aspect-2/3 sm:mx-auto sm:mb-0 sm:max-w-md lg:absolute lg:bottom-[-3.5%] lg:left-1/2 lg:h-[107%] lg:max-w-none lg:-translate-x-[58%]">
                <LitBuilding project={project} light={light} floor={floor} onPick={setFloor} />
              </div>
            ) : (
              <div className="lg:absolute lg:inset-x-0 lg:bottom-0">
                <HeroBuilding image={frontPicture} />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative bg-night">
        <div className="wrap grid items-center gap-x-16 gap-y-7 pt-5 pb-6 lg:pt-3 lg:pb-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {project ? (
              <PickedHome project={project} floor={floor} onShow={onShow} />
            ) : (
              <p className="text-lg text-mist">Pull the time to watch the sky over Dhaka.</p>
            )}
          </div>
          <div className="min-h-30 lg:col-span-6">{rail && <TimeRail {...rail} />}</div>
        </div>
      </div>
    </section>
  )
}
