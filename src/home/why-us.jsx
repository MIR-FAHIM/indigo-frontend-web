import { useEffect, useRef, useState } from 'react'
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

export function WhyUs() {
  const [active, setActive] = useState(0)
  const list = useRef(null)

  // The reason crossing the middle of the screen decides which picture shows.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting)
        if (current) setActive(Number(current.target.dataset.index))
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    for (const item of list.current.children) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="wrap py-20 lg:py-28">
      <h2 className="display max-w-4xl text-4xl text-indigo lg:text-6xl">
        Why families choose us, from the roof down
      </h2>
      <div className="mt-12 grid gap-x-16 lg:mt-16 lg:grid-cols-12">
        <div className="hidden lg:col-span-6 lg:block">
          <div className="sticky top-28 flex h-[min(76vh,44rem)] gap-4">
            <div className="relative flex-1 overflow-hidden bg-sky">
              {reasons.map((reason, index) => (
                <Picture
                  key={reason.place}
                  image={reason.image}
                  sizes="38rem"
                  className={`absolute inset-0 size-full transition-opacity duration-500 ${index === active ? '' : 'opacity-0'}`}
                />
              ))}
            </div>
            {/* A lift riding down the building as you read. */}
            <div className="relative w-2 bg-sky" aria-hidden="true">
              <span
                className="absolute inset-x-0 top-0 bg-leaf transition-transform duration-500 ease-settle"
                style={{ height: `${100 / reasons.length}%`, transform: `translateY(${active * 100}%)` }}
              />
            </div>
          </div>
        </div>

        <ol ref={list} className="grid gap-14 lg:col-span-6 lg:gap-0">
          {reasons.map(({ place, title, text, image: picture }, index) => (
            <li
              key={place}
              data-index={index}
              className={`transition-opacity duration-500 lg:flex lg:min-h-[min(52vh,30rem)] lg:flex-col lg:justify-center lg:first:min-h-[min(76vh,44rem)] lg:last:min-h-[min(76vh,44rem)] ${index === active ? '' : 'lg:opacity-40'}`}
            >
              <Picture image={picture} sizes="66vw" className="mb-5 aspect-[4/3] w-full bg-sky lg:hidden" />
              <p className="font-semibold text-leaf-dark">{place}</p>
              <h3 className="display mt-1 text-3xl text-indigo lg:text-4xl">{title}</h3>
              <p className="mt-3 max-w-lg text-lg lg:text-xl lg:leading-normal">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
