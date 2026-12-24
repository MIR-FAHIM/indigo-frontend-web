import { useRef } from 'react'
import { Picture } from './picture.jsx'
import { PictureViewer } from './picture-viewer.jsx'

// Pictures in full rows. Tapping one opens all of them full screen.
// Each picture is as wide as its shape asks for at the row height, then the row stretches to fit.
export function Gallery({ images }) {
  const viewer = useRef(null)
  return (
    <>
      <ul className="flex flex-wrap gap-3 [--row:14rem] after:grow-10 after:content-[''] sm:gap-4 sm:[--row:16rem] lg:[--row:20rem]">
        {images.map((image, position) => {
          const shape = image.width / image.height
          return (
            // The name lets a picture glide to its new place when the list is filtered.
            <li
              key={image.src}
              className="min-w-0"
              style={{
                flex: `${shape} 1 calc(var(--row) * ${shape})`,
                viewTransitionName: `picture${image.src.replace(/\W/g, '-')}`,
              }}
            >
              <button
                type="button"
                onClick={() => viewer.current.open(position)}
                className="group block size-full cursor-zoom-in overflow-hidden bg-sky"
              >
                <Picture
                  image={image}
                  sizes={`(min-width: 1024px) ${Math.ceil(shape * 26)}rem, (min-width: 640px) ${Math.ceil(shape * 22)}rem, ${shape > 1 ? 90 : 45}vw`}
                  className="h-auto min-h-full w-full transition-transform duration-700 ease-settle group-hover:scale-[1.03]"
                />
                <span className="sr-only">Open full screen</span>
              </button>
            </li>
          )
        })}
      </ul>
      <PictureViewer ref={viewer} images={images} />
    </>
  )
}
