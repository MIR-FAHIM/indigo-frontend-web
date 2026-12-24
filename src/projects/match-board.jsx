/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Safari forgets that a <table> is one when its rows become a grid. */
import { useState } from 'react'
import { ButtonLink } from '../components/button.jsx'
import { SampleTag } from '../components/notes.jsx'
import { Picture } from '../components/picture.jsx'
import { whatsappLink } from '../config/site.js'
import { sameEverywhere, wishesFor } from './wishes.js'

const list = new Intl.ListFormat('en-GB')

const everyOne = { 1: 'your wish', 2: 'both your wishes' }

function describe(names, score, total) {
  if (total === 0) return 'Tap what matters to you, and the best match lights up.'
  const wishes = score < total ? `${score} of your ${total} wishes` : (everyOne[total] ?? `all ${total} of your wishes`)
  if (names.length === 1) return `${names[0]} fits ${wishes}.`
  return `${list.format(names)} ${score < total ? 'each fit' : 'fit'} ${wishes}.`
}

function message(names, picked) {
  const wishes = list.format(picked.map(({ words }) => words))
  return `Hello, these things matter to me: ${wishes}. Your website says that ${list.format(names)} ${names.length === 1 ? 'fits' : 'fit'} best. Please tell me more.`
}

// Our buildings next to each other. Every row is a wish: tapping it counts for the buildings that fit it best.
export function MatchBoard({ projects }) {
  const [keys, setKeys] = useState([])
  const wishes = wishesFor(projects)
  const picked = wishes.filter(({ key }) => keys.includes(key))
  const scores = projects.map((_, index) => picked.filter(({ fits }) => fits[index]).length)
  const top = Math.max(...scores)
  const isBest = (index) => picked.length > 0 && scores[index] === top
  const best = projects.filter((_, index) => isBest(index))
  const same = [...sameEverywhere(projects), 'one home on each floor']
  const toggle = (key) => setKeys(keys.includes(key) ? keys.filter((item) => item !== key) : [...keys, key])
  const row = 'grid grid-cols-(--columns) gap-x-1.5 lg:gap-x-2'
  const isSample = (field) => projects.some(({ sample_fields: samples }) => samples.includes(field))

  return (
    <section id="match" className="bg-sky">
      <div className="wrap grid grid-cols-1 gap-x-16 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
          <h2 className="display text-5xl text-indigo lg:text-6xl">Which one fits you?</h2>
          <p className="mt-5 max-w-md text-lg text-muted">
            {{ 2: 'Both', 3: 'All three' }[projects.length] ?? 'All of them'} have {list.format(same)}. This is where they differ.
          </p>
          <div className="mt-8 hidden lg:block">
            <Answer projects={best} picked={picked} text={describe(best.map(({ name }) => name), top, picked.length)} />
          </div>
        </div>

        <div className="lg:col-span-8">
          <div
            role="table"
            className="[--columns:repeat(var(--count),minmax(0,1fr))] lg:[--columns:1.25fr_repeat(var(--count),minmax(0,1fr))]"
            style={{ '--count': projects.length }}
          >
            <div role="rowgroup">
              <div role="row" className={row}>
                <div role="columnheader" className="hidden text-left align-bottom lg:flex lg:items-end lg:pb-4">
                  <span className="text-lg text-muted">Tap what matters</span>
                </div>
                {projects.map(({ slug, name, cover_image: cover }, index) => (
                  <div
                    key={slug}
                    role="columnheader"
                    className={`border-t-6 px-3 pt-3 pb-4 text-left transition-colors duration-300 sm:px-4 ${isBest(index) ? 'border-leaf bg-white' : 'border-transparent'}`}
                  >
                    {cover && <Picture image={{ ...cover, alt: '' }} sizes="12rem" className="aspect-square w-full bg-line object-top" />}
                    <span className="mt-3 block text-lg leading-tight font-semibold text-indigo sm:text-xl">
                      {name.replace('Indigo ', '')}
                    </span>
                    <span className="mt-2 flex h-2 gap-1" aria-hidden="true">
                      {picked.map(({ key, fits }) => (
                        <span key={key} className={`h-2 flex-1 rounded-sm transition-colors ${fits[index] ? 'bg-leaf' : 'bg-line'}`} />
                      ))}
                    </span>
                    <span className="sr-only">
                      {picked.length > 0 && `, fits ${scores[index]} of ${picked.length}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div role="rowgroup">
              {wishes.map(({ key, label, facts, fits }) => {
                const isPicked = keys.includes(key)
                return (
                  <div key={key} role="row" className={`${row} border-t border-line`}>
                    <div role="rowheader" className="col-span-full text-left lg:col-span-1">
                      <button
                        type="button"
                        aria-pressed={isPicked}
                        onClick={() => toggle(key)}
                        className="group flex min-h-12 w-full cursor-pointer items-center gap-3 pt-2 text-left text-lg leading-tight font-semibold lg:min-h-16 lg:pt-0"
                      >
                        <span className="-mt-0.5 grid size-6 shrink-0 place-items-center rounded-sm border-2 border-indigo bg-white transition-colors group-hover:bg-line group-aria-pressed:bg-indigo">
                          <svg viewBox="0 0 12 12" className="size-3.5 fill-none stroke-white" strokeWidth="2.2" aria-hidden="true">
                            <path d="M1.5 6.500l3 3 6-7" />
                          </svg>
                        </span>
                        {label}
                      </button>
                    </div>
                    {projects.map(({ slug }, index) => (
                      <div
                        key={slug}
                        role="cell"
                        className={`flex items-center px-3 py-2.5 leading-snug transition-colors duration-300 sm:px-4 ${isPicked && fits[index] ? 'bg-leaf font-semibold text-night' : isBest(index) ? 'bg-white' : ''} ${isPicked && !fits[index] ? 'text-muted' : ''}`}
                      >
                        {facts[index]}
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>
          {(isSample('flats') || isSample('construction_progress')) && (
            <SampleTag className="mt-5">Floors up and homes available are samples</SampleTag>
          )}
          <div className="mt-8 lg:hidden">
            <Answer projects={best} picked={picked} text={describe(best.map(({ name }) => name), top, picked.length)} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Answer({ projects, picked, text }) {
  return (
    <div className="border-l-4 border-leaf pl-5">
      <p aria-live="polite" className="max-w-sm text-2xl leading-snug font-semibold">
        {text}
      </p>
      {picked.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-3">
          {projects.length === 1 && <ButtonLink to={`/projects/${projects[0].slug}`}>See {projects[0].name}</ButtonLink>}
          <ButtonLink
            href={whatsappLink(message(projects.map(({ name }) => name), picked))}
            look={projects.length === 1 ? 'outline' : 'primary'}
            icon="chat"
          >
            Ask on WhatsApp
          </ButtonLink>
        </div>
      )}
    </div>
  )
}
