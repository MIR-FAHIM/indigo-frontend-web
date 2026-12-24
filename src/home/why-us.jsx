import { useState } from 'react'
import { Picture } from '../components/picture.jsx'
import { image } from '../site-pictures/image.js'

// These pictures belong to the text, so they stay when a project changes its own.
const reasons = [
  {
    place: 'On the roof',
    title: 'A garden at the top',
    text: 'Every building ends in trees and planters under an open frame, with room to sit outside in the evening.',
    image: image('sofiyaa/07', 'Indigo Sofiyaa at night from above, with the roof garden lit'),
  },
  {
    place: 'On your floor',
    title: 'No neighbour across the landing',
    text: 'There is one flat on each floor, so windows and balconies open on more than one side of the building.',
    image: image('hanora/04', 'Front corner of Indigo Hanora with glass on every floor'),
  },
  {
    place: 'On the balcony',
    title: 'Green you can touch',
    text: 'Each flat has three balconies. Planters are built into the front, so the greenery is part of the building.',
    image: image('delera/07', 'Looking up at the glass and hanging plants of Indigo Delera'),
  },
  {
    place: 'At the gate',
    title: 'Cars stay on the ground floor',
    text: 'The ground floor is for parking and the entrance, so the first home already sits one level above the street.',
    image: image('hanora/07', 'Gate and planters at the entrance of Indigo Hanora'),
  },
  {
    place: 'Down the road',
    title: 'We work where you live',
    text: 'Our office is in Sector 13, Uttara. If you have a question about your building, we are in the same part of the city.',
    image: image('delera/03', 'Indigo Delera seen from across the junction'),
  },
]

// For a computer: one reason open at a time, next to its picture.
function ReasonList() {
  const [active, setActive] = useState(0)
  return (
    <div className="hidden gap-x-16 lg:grid lg:h-[32rem] lg:grid-cols-12">
      <ol className="relative border-l-4 border-sky lg:col-span-5">
        {/* A lift riding down the building with the open reason. */}
        <span
          aria-hidden="true"
          className="absolute top-0 -left-1 h-56 w-1 bg-leaf transition-transform duration-500 ease-settle"
          style={{ transform: `translateY(${active * 4.5}rem)` }}
        />
        {reasons.map(({ place, title, text }, index) => (
          <li
            key={place}
            className={`overflow-hidden border-b border-line transition-[height] duration-500 ease-settle last:border-b-0 ${index === active ? 'h-56' : 'h-18'}`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={index === active}
                onClick={() => setActive(index)}
                className="group block h-18 w-full cursor-pointer pt-1 pl-7 text-left -outline-offset-3"
              >
                <span className="block leading-snug font-semibold text-leaf-dark">{place}</span>
                <span className="block text-2xl leading-tight font-semibold text-indigo underline-offset-4 group-hover:underline group-aria-expanded:no-underline">
                  {title}
                </span>
              </button>
            </h3>
            <p
              className={`max-w-md pt-2 pl-7 text-xl leading-normal transition-[opacity,visibility] duration-500 ${index === active ? '' : 'invisible opacity-0'}`}
            >
              {text}
            </p>
          </li>
        ))}
      </ol>
      <div className="relative overflow-hidden bg-sky lg:col-span-7">
        {reasons.map((reason, index) => (
          <Picture
            key={reason.place}
            image={reason.image}
            sizes="44rem"
            className={`absolute inset-0 size-full transition-[opacity,scale,visibility] duration-700 ease-settle ${index === active ? '' : 'invisible scale-105 opacity-0'}`}
          />
        ))}
      </div>
    </div>
  )
}

// For a phone: the same reasons as cards to push sideways.
function ReasonCards() {
  return (
    <ol className="-mx-5 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] lg:hidden">
      {reasons.map(({ place, title, text, image: picture }) => (
        <li key={place} className="w-[80vw] max-w-96 shrink-0 snap-start">
          <Picture image={picture} sizes="54vw" className="aspect-[4/3] w-full bg-sky" />
          <p className="mt-5 font-semibold text-leaf-dark">{place}</p>
          <h3 className="mt-1 text-2xl leading-tight font-semibold text-indigo">{title}</h3>
          <p className="mt-2 text-lg">{text}</p>
        </li>
      ))}
    </ol>
  )
}

export function WhyUs() {
  return (
    <section className="wrap overflow-x-clip py-16 lg:py-24">
      <h2 className="display max-w-4xl text-4xl text-indigo lg:text-6xl">Why families choose us, from the roof down</h2>
      <div className="mt-10 lg:mt-14">
        <ReasonList />
        <ReasonCards />
      </div>
    </section>
  )
}
