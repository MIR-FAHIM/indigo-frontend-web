import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'

// Glides to a section of the page you are on, but opens a new page straight at its place.
// Must come before <ScrollRestoration />, which does the scrolling.
export function SmoothScroll() {
  const { pathname, key } = useLocation()
  const page = useRef(null)

  useLayoutEffect(() => {
    document.documentElement.toggleAttribute('data-glide', page.current === pathname)
    page.current = pathname
  }, [pathname, key])

  return null
}
