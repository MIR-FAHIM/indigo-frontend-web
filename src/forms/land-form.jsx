import { useId, useState } from 'react'
import { landAreas, landRoles, plotSize, plotSizes, roadWidths } from '../config/land-options.js'
import { Choices } from './choices.jsx'
import { checkLand, landMessage } from './land-message.js'
import { PersonFields } from './person-fields.jsx'
import { blankPerson } from './person.js'
import { PlateFields } from './plate-fields.jsx'
import { PlotDrawing } from './plot-drawing.jsx'
import { SendMessage } from './send-message.jsx'
import { TextField } from './text-field.jsx'
import { useMessageForm } from './use-message-form.js'

const blank = {
  katha: null,
  sides: [],
  width: 'unknown',
  area: 'uttara',
  plate: { sector: '', block: '', road: '', plot: '' },
  elsewhere: '',
  role: 'owner',
  note: '',
  person: blankPerson,
}

// `startingKatha` is the size picked on the Home page. It counts until the slider here is moved.
export function LandForm({ startingKatha }) {
  const sizeId = useId()
  const [answers, setAnswers] = useState(blank)
  const land = { ...answers, katha: answers.katha ?? startingKatha ?? plotSizes.start }
  const change = (key) => (value) => setAnswers((current) => ({ ...current, [key]: value }))
  const message = landMessage(land)
  const { formProps, errors, isOpened, isSaved } = useMessageForm({ message, errors: checkLand(land) })
  const size = plotSize(land.katha)
  const noPlate = land.area === 'elsewhere'

  return (
    <section id="plot">
      <form
        {...formProps}
        className="wrap grid grid-cols-1 gap-x-16 gap-y-8 py-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:py-24"
      >
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 className="display text-4xl text-indigo lg:text-6xl">Draw your plot</h2>
          <p className="mt-4 max-w-xl text-xl leading-normal">
            Fill in what you know and leave the rest. Your message writes itself at the end.
          </p>
        </div>

        <div className="lg:col-span-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div className="mx-auto max-w-lg lg:sticky lg:top-28 lg:max-w-[min(100%,66vh)]">
            <PlotDrawing
              katha={land.katha}
              sides={land.sides}
              width={land.width}
              plate={noPlate ? blank.plate : land.plate}
              onSidesChange={change('sides')}
            />
          </div>
        </div>

        <div className="grid max-w-2xl grid-cols-1 content-start gap-10 lg:col-span-7 lg:col-start-6">
          <div className="max-w-xl">
            <label htmlFor={sizeId} className="flex items-baseline justify-between gap-4 text-xl font-semibold">
              Plot size
              <output htmlFor={sizeId} className="display text-3xl whitespace-nowrap text-indigo">
                {size.label}
              </output>
            </label>
            <input
              id={sizeId}
              type="range"
              min={plotSizes.min}
              max={plotSizes.max}
              step={plotSizes.step}
              value={land.katha}
              onChange={(event) => change('katha')(Number(event.target.value))}
              aria-valuetext={size.words}
              className="slider mt-2 w-full text-indigo [--thumb:var(--color-leaf)]"
            />
            <p className="text-muted">
              {size.sqft}
              {size.isLargest && '. Write the exact size in the note below.'}
            </p>
          </div>

          <Choices
            name="width"
            legend={land.sides.length > 1 ? 'How wide is the widest road?' : 'How wide is the road?'}
            options={roadWidths}
            value={land.width}
            onChange={change('width')}
          />

          <div>
            <Choices
              name="area"
              legend="Where is the plot?"
              options={landAreas}
              value={land.area}
              onChange={change('area')}
            />
            <div className="mt-4">
              {noPlate ? (
                <TextField
                  label="Area and address"
                  name="elsewhere"
                  maxLength={160}
                  value={land.elsewhere}
                  onChange={change('elsewhere')}
                  error={errors.elsewhere}
                />
              ) : (
                <PlateFields value={land.plate} onChange={change('plate')} error={errors.sector} />
              )}
            </div>
          </div>

          <Choices name="role" legend="You are" options={landRoles} value={land.role} onChange={change('role')} />

          <PersonFields person={land.person} onChange={change('person')} errors={errors} />

          <TextField
            label="Anything else we should know?"
            optional
            long
            name="note"
            maxLength={600}
            value={land.note}
            onChange={change('note')}
          />

          <SendMessage text={message.text} isOpened={isOpened} isSaved={isSaved} />
        </div>
      </form>
    </section>
  )
}
