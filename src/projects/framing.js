// How tall the frame is for its width.
export const shape = 5 / 4

// Moves `focus` to the middle of the frame without showing past the picture's edge.
export function framing({ image, focus }) {
  const { x, y, zoom } = focus
  const tall = shape / (image.height / image.width)
  const keepInside = (value, part) => Math.min(Math.max(value, part / 2 / zoom), 1 - part / 2 / zoom)
  // A picture flatter than the frame is enlarged until it fills the height.
  const fill = Math.max(1, tall)
  const across = keepInside(x, 1 / fill)
  const down = keepInside(y, tall / fill)
  return {
    width: `${fill * 100}%`,
    transform: `translate(${-across * zoom * 100}%, ${-down * zoom * 100}%) scale(${zoom})`,
  }
}
