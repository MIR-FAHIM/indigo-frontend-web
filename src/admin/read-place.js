// Finds a position in what people copy from Google Maps: the two numbers of a spot, the same in
// degrees and minutes, or the long address of a place. Gives { lat, lng } or null.
const number = String.raw`(-?\d{1,3}\.\d+)`
const patterns = [
  new RegExp(`!3d${number}!4d${number}`), // the pin itself comes before the middle of the map
  new RegExp(`[?&](?:q|query|ll|destination)=(?:loc:)?${number}(?:,|%2C)\\+?${number}`),
  new RegExp(`@${number},${number}`),
  new RegExp(`^\\s*\\(?${number}\\s*,\\s*${number}\\)?\\s*$`),
]
const degrees = /(\d{1,3})°\s*(\d{1,2})['′]\s*([\d.]+)["″]?\s*N[\s,+]+(\d{1,3})°\s*(\d{1,2})['′]\s*([\d.]+)["″]?\s*E/

const round = (value) => Number(value.toFixed(6))

export function readPlace(text) {
  for (const pattern of patterns) {
    const found = text.match(pattern)
    if (found) return { lat: round(Number(found[1])), lng: round(Number(found[2])) }
  }
  const found = text.match(degrees)?.slice(1).map(Number)
  if (!found) return null
  const [a, b, c, d, e, f] = found
  return { lat: round(a + b / 60 + c / 3600), lng: round(d + e / 60 + f / 3600) }
}
