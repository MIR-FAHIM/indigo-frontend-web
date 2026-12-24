import { useEffect, useState } from 'react'
import { BuildingDrawing } from '../components/building-drawing.jsx'
import { SectionTitle } from './section-title.jsx'
import { StepList } from './step-list.jsx'

const pause = 1500

// From empty plot to lights on. The drawing follows the picked milestone.
export function Milestones({ project }) {
  const { milestones, floors } = project
  const last = milestones.length - 1
  const [active, setActive] = useState(last)
  const [playing, setPlaying] = useState(false)
  const running = playing && active < last

  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => setActive((step) => step + 1), pause)
    return () => clearTimeout(timer)
  }, [running, active])

  function toggle() {
    setPlaying(!running)
    if (!running) setActive(0)
  }

  function pick(index) {
    setPlaying(false)
    setActive(index)
  }

  return (
    <section className="on-night bg-night text-white">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-8 py-16 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:py-24">
        <div className="lg:col-span-7 lg:self-end">
          <SectionTitle tone="night" sample={project.is_sample}>
            From empty plot to lights on
          </SectionTitle>
        </div>
        <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
          <BuildingDrawing
            floors={floors}
            look="night"
            built={milestones[active].floors_built}
            lit={active === last}
            label={`Drawing of ${project.name} at this point: ${milestones[active].title}`}
            className="mx-auto h-[min(46vh,30rem)] lg:h-[38rem]"
          />
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={toggle}
              className="min-h-12 rounded-sm bg-leaf px-5 pt-0.5 font-semibold text-night transition-colors hover:bg-[#abd016]"
            >
              {running ? 'Stop' : 'Watch it being built'}
            </button>
          </div>
        </div>
        <div className="lg:col-span-7">
          <StepList steps={milestones} active={active} onPick={pick} tone="night" />
        </div>
      </div>
    </section>
  )
}
