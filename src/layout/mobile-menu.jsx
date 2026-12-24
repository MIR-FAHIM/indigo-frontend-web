import { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router'
import { ButtonLink } from '../components/button.jsx'
import { Icon } from '../components/icon.jsx'
import { Logo } from '../components/logo.jsx'
import { navigation, site, whatsappLink } from '../config/site.js'

// A native <dialog>, so the browser handles focus, Escape and the page behind.
export function MobileMenu({ ref }) {
  const { key } = useLocation()

  // Close after moving to a page, and when the window grows to desktop width.
  useEffect(() => {
    ref.current?.close()
  }, [key, ref])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const close = () => ref.current?.close()
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [ref])

  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      className="panel on-night m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-night text-white"
    >
      <div className="flex min-h-full flex-col">
        <div className="wrap flex h-18 shrink-0 items-center justify-between">
          <Logo tone="night" className="h-9 w-auto min-[360px]:h-11" />
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="-mr-2 inline-flex min-h-12 items-center gap-2 rounded-sm px-2 font-semibold"
          >
            <span className="pt-1">Close</span>
            <Icon name="close" className="size-7" />
          </button>
        </div>

        <nav aria-label="Main" className="wrap my-auto py-6">
          <ul>
            {navigation.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={() => ref.current?.close()}
                  className="display -ml-4 block border-l-4 border-transparent py-2 pl-3 text-[2rem] aria-[current=page]:border-leaf aria-[current=page]:text-leaf"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wrap shrink-0 pb-8">
          <address className="mb-5 text-mist not-italic">{site.address.lines.join(', ')}</address>
          <div className="grid grid-cols-2 gap-3">
            <ButtonLink href={`tel:${site.phones[0].number}`} look="night" icon="phone">
              Call us
            </ButtonLink>
            <ButtonLink
              href={whatsappLink('Hello, I would like to know more about your flats.')}
              look="leaf"
              icon="chat"
            >
              WhatsApp
            </ButtonLink>
          </div>
        </div>
      </div>
    </dialog>
  )
}
