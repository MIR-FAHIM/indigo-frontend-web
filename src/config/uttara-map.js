// The area drawn in public/images/uttara-map.svg. The map script and the pins
// both use these numbers, so a pin always lands in the right place.
const bounds = { north: 23.8835, south: 23.8405, west: 90.3495, east: 90.4065 }
const squeeze = Math.cos((((bounds.north + bounds.south) / 2) * Math.PI) / 180)

export const mapWidth = 1200
export const mapHeight = Math.round((mapWidth * (bounds.north - bounds.south)) / ((bounds.east - bounds.west) * squeeze))

// Position on the map as fractions from the top left corner.
export function toMap({ lat, lng }) {
  return {
    x: (lng - bounds.west) / (bounds.east - bounds.west),
    y: (bounds.north - lat) / (bounds.north - bounds.south),
  }
}

export const metroStations = [
  { name: 'Uttara North', lat: 23.8691, lng: 90.36753, labelAbove: true },
  { name: 'Uttara Center', lat: 23.85972, lng: 90.36518 },
  { name: 'Uttara South', lat: 23.8459, lng: 90.36315 },
]
