const zone = { timeZone: 'Asia/Dhaka' }

// "2026-12-24", the day in Dhaka.
export const dayKey = (date) => date.toLocaleDateString('en-CA', zone)

// "Today, 1:43 pm", "Yesterday, 4:10 pm" or "21 December, 9:05 am", as the clock in Dhaka shows it.
export function when(iso, now = new Date()) {
  const date = new Date(iso)
  const time = date.toLocaleTimeString('en-GB', { ...zone, hour: 'numeric', minute: '2-digit', hour12: true })
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)
  if (dayKey(date) === dayKey(now)) return `Today, ${time}`
  if (dayKey(date) === dayKey(yesterday)) return `Yesterday, ${time}`
  const isThisYear = dayKey(date).slice(0, 4) === dayKey(now).slice(0, 4)
  const day = date.toLocaleDateString('en-GB', {
    ...zone,
    day: 'numeric',
    month: 'long',
    ...(!isThisYear && { year: 'numeric' }),
  })
  return `${day}, ${time}`
}

export const todayInWords = (now = new Date()) =>
  now.toLocaleDateString('en-GB', { ...zone, weekday: 'long', day: 'numeric', month: 'long' })
