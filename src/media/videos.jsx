import { useRef, useState } from 'react'
import { Icon } from '../components/icon.jsx'
import { SampleTag } from '../components/notes.jsx'
import { Picture } from '../components/picture.jsx'

const coverOf = ({ image, project }) => image ?? project.cover_image

// YouTube is only loaded once somebody presses play.
export function Videos({ items }) {
  const dialog = useRef(null)
  const [playing, setPlaying] = useState(null)

  function play(item) {
    setPlaying(item)
    dialog.current.showModal()
  }

  return (
    <>
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.id} className="group relative">
            <div className="relative aspect-video overflow-hidden bg-night">
              {coverOf(item) && (
                <Picture
                  image={coverOf(item)}
                  sizes="(min-width: 640px) 45vw, 60vw"
                  className={`size-full transition-transform duration-700 ease-settle ${item.youtube_id ? 'group-hover:scale-[1.03]' : 'opacity-35'}`}
                />
              )}
              {item.youtube_id ? (
                <span className="absolute bottom-4 left-4 grid size-16 place-items-center rounded-sm bg-leaf text-night">
                  <Icon name="play" className="size-8" />
                </span>
              ) : (
                <span className="absolute bottom-4 left-4 text-lg font-semibold text-white">Your video goes here</span>
              )}
            </div>
            <h3 className="mt-3 text-xl leading-tight font-semibold">
              {item.youtube_id ? (
                <button
                  type="button"
                  onClick={() => play(item)}
                  className="cursor-pointer text-left group-hover:text-indigo after:absolute after:inset-0"
                >
                  <span className="sr-only">Play: </span>
                  {item.title}
                </button>
              ) : (
                item.title
              )}
            </h3>
            <p className="mt-1 text-muted">{item.project.name}</p>
            {item.is_sample && <SampleTag className="mt-2">Sample</SampleTag>}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Video"
        onClose={() => setPlaying(null)}
        className="panel on-night m-0 h-dvh max-h-none w-full max-w-none bg-night text-white"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 p-3 sm:p-5">
            <p className="pl-1 text-lg leading-tight font-semibold">{playing?.title}</p>
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current.close()}
              className="grid size-12 shrink-0 place-items-center rounded-sm border border-white/30 transition-colors hover:border-white hover:bg-white/10"
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="grid min-h-0 flex-1 place-items-center pb-4 sm:px-5">
            {playing && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${playing.youtube_id}?autoplay=1&rel=0`}
                title={playing.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                className="aspect-video max-h-full w-full max-w-[min(100%,150vh)]"
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  )
}
