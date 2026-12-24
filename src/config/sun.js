import { site } from './site.js'

// Where the sun stands in Dhaka. Minutes are counted since 1970 in UTC, as in office-hours.js.
// The formulas are the short ones of the Astronomical Almanac, right to about a minute.
export const minutesPerDay = 24 * 60
const dhakaAhead = 6 * 60
const { lat, lng } = site.address

const sin = (degrees) => Math.sin((degrees * Math.PI) / 180)
const cos = (degrees) => Math.cos((degrees * Math.PI) / 180)
const degrees = (radians) => (radians * 180) / Math.PI

// The first minute of the day in Dhaka that `minute` is in.
export const startOfDay = (minute) =>
  Math.floor((minute + dhakaAhead) / minutesPerDay) * minutesPerDay - dhakaAhead

// `height` above the horizon and `direction` from north (east is 90), both in degrees.
export function sunAt(minute) {
  const days = minute / minutesPerDay - 10957.5 // since noon on 1 January 2000
  const anomaly = 357.528 + 0.9856003 * days
  const longitude = 280.46 + 0.9856474 * days + 1.915 * sin(anomaly) + 0.02 * sin(2 * anomaly)
  const tilt = 23.439
  const ascension = degrees(Math.atan2(cos(tilt) * sin(longitude), cos(longitude)))
  const declination = degrees(Math.asin(sin(tilt) * sin(longitude)))
  const turn = (18.697374558 + 24.06570982441908 * days) * 15 + lng - ascension
  const height = degrees(Math.asin(sin(lat) * sin(declination) + cos(lat) * cos(declination) * cos(turn)))
  const direction = degrees(
    Math.atan2(-sin(turn), (sin(declination) / cos(declination)) * cos(lat) - sin(lat) * cos(turn)),
  )
  return { height, direction: (direction + 360) % 360 }
}

// The parts of a day, as [first, last] minute after midnight, in which `test` is true.
function partsOfDay(day, test) {
  const parts = []
  for (let time = 0; time < minutesPerDay; time += 1) {
    if (!test(sunAt(day + time))) continue
    const last = parts.at(-1)
    if (last?.[1] === time - 1) last[1] = time
    else parts.push([time, time])
  }
  return parts
}

// Sunrise and sunset, with the edge of the sun on the horizon.
export const daylight = (day) => partsOfDay(day, ({ height }) => height > -0.833)[0]

const compass = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west']

function directionOf(facing) {
  const index = compass.indexOf(facing?.trim().toLowerCase().replace(/[\s-]+/, '-'))
  return index < 0 ? null : index * 45
}

// When the sun reaches the front of a building, if nothing stands before it. Null for an unknown side.
export function sunOnFront(facing, day) {
  const front = directionOf(facing)
  if (front === null) return null
  return partsOfDay(day, ({ height, direction }) => height > 0 && cos(direction - front) > 0)
}

// Whether a front gets the sun in the morning, in the evening or both.
export function sunTimes(facing) {
  const front = directionOf(facing)
  if (front === null) return []
  return [sin(front) > 0.1 && 'morning', sin(front) < -0.1 && 'evening'].filter(Boolean)
}
