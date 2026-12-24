import { useSyncExternalStore } from 'react'

function everyFewSeconds(notify) {
  const timer = setInterval(notify, 5000)
  return () => clearInterval(timer)
}
const minuteNow = () => Math.floor(Date.now() / 60_000)
const whileBuilding = () => null

// This minute, counted since 1970 in UTC. Null in the ready-made HTML, which has no "now".
export const useMinuteNow = () => useSyncExternalStore(everyFewSeconds, minuteNow, whileBuilding)
