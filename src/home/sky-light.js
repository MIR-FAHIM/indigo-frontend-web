const between = (value, from, to) => Math.min(1, Math.max(0, (value - from) / (to - from)))

// How a sun `height` degrees above the horizon colours the sky, each from 0 to 1.
export function skyLight(height) {
  return {
    day: between(height, -5, 12),
    glow: Math.exp(-((height / 7) ** 2)),
    night: 1 - between(height, -9, 1),
  }
}
