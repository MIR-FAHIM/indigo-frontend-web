import { Picture } from './picture.jsx'

function Leaf({ flip, className }) {
  return (
    <svg viewBox="114 255 143 164" className={className} aria-hidden="true">
      <path
        d="M257 255V382Q183 393 114 419Q194 345 257 255Z"
        className="fill-leaf"
        transform={flip ? 'translate(371 0) scale(-1 1)' : undefined}
      />
    </svg>
  )
}

// The company logo with a real building standing in for the drawn one.
export function HeroBuilding({ image }) {
  return (
    <div className="flex items-end justify-center gap-[3%] overflow-hidden">
      <Leaf className="w-[17%] origin-bottom-right animate-grow" />
      <div className="roof-window aspect-[2/3] w-[56%] animate-rise">
        <Picture image={image} sizes="(min-width: 1024px) 26rem, 60vw" priority className="size-full" />
      </div>
      <Leaf flip className="w-[17%] origin-bottom-left animate-grow" />
    </div>
  )
}
