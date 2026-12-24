import sizes from './images.json' with { type: 'json' }

// The pictures in public/images. Builds the same image object as the API.
export function image(key, alt) {
  const { width, height, sizes: widths } = sizes[key]
  const url = (w) => `/images/${key}-${w}.webp`
  return {
    src: url(widths.at(-1)),
    srcset: widths.map((w) => `${url(w)} ${w}w`).join(', '),
    share: `/images/${key}-share.jpg`,
    width,
    height,
    alt,
  }
}
