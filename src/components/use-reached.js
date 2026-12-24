import { useEffect, useState } from 'react'

// False while `ref` waits below the screen, true from the moment that the visitor reaches it. The ready-made
// page says true, so everything is there without JavaScript too.
export function useReached(ref) {
  const [isReached, setIsReached] = useState(true)
  useEffect(() => {
    if (ref.current.getBoundingClientRect().top < window.innerHeight) return
    setIsReached(false)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setIsReached(true)
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return isReached
}
