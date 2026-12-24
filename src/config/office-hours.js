import { clock } from './clock.js'
import { site } from './site.js'

const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const minutesPerDay = 24 * 60
const dhakaAhead = 6 * 60 // minutes ahead of UTC; Bangladesh does not change its clocks
const lastVisit = 2 * 60 // nobody can plan a visit for the last two hours of a day

// `minute` is the number of minutes since 1970 in UTC, so visitors abroad see Dhaka's hours too.
export function officeStatus(minute) {
  const { days, opens, closes } = site.hours
  const local = minute + dhakaAhead
  const time = local % minutesPerDay
  const day = (Math.floor(local / minutesPerDay) + 4) % 7 // 1 January 1970 was a Thursday
  const dhakaTime = `It is ${clock(time)} in Dhaka.`

  if (days.includes(day) && time >= opens * 60 && time < closes * 60) {
    return { isOpen: true, text: `Open now, until ${clock(closes * 60)}`, dhakaTime }
  }
  const isOpening = (ahead) => days.includes((day + ahead) % 7) && (ahead > 0 || time < opens * 60)
  const wait = [0, 1, 2, 3, 4, 5, 6, 7].find(isOpening)
  const when = ['today', 'tomorrow'][wait] ?? `on ${dayNames[(day + wait) % 7]}`
  return { isOpen: false, text: `Closed now, opens ${when} at ${clock(opens * 60)}`, dhakaTime }
}

// The next days in Dhaka on which the office is open, as { key: '2026-12-31', label: 'Thu 31 Dec' }.
export function openDays(minute, count) {
  const { days, closes } = site.hours
  const local = minute + dhakaAhead
  const today = Math.floor(local / minutesPerDay)
  const isTooLate = local % minutesPerDay > closes * 60 - lastVisit
  const list = []
  for (let day = today + (isTooLate ? 1 : 0); list.length < count; day += 1) {
    if (!days.includes((day + 4) % 7)) continue
    const date = new Date(day * minutesPerDay * 60_000)
    const words = date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' })
    list.push({ key: date.toISOString().slice(0, 10), label: words.replace(',', '') })
  }
  return list
}
