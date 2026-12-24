import { useRef } from 'react'
import { Link, NavLink } from 'react-router'
import { ButtonLink } from '../components/button.jsx'
import { Icon } from '../components/icon.jsx'
import { Logo } from '../components/logo.jsx'
import { navigation, whatsappLink } from '../config/site.js'
import { MobileMenu } from './mobile-menu.jsx'

export function SiteHeader() {
  const menu = useRef(null)
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white [view-transition-name:site-header]">
      <div className="wrap flex h-18 items-center justify-between gap-4 lg:h-20">
        <Link to="/" className="shrink-0 rounded-sm">
          <Logo className="h-9 w-auto min-[360px]:h-11 lg:h-12" />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-stretch gap-7 xl:gap-9">
            {navigation.map(({ to, label }) => (
              <li key={to} className="flex">
                <NavLink
                  to={to}
                  end={to === '/'}
                  className="flex items-center border-y-4 border-transparent pt-1 font-medium transition-colors hover:text-indigo aria-[current=page]:border-b-leaf aria-[current=page]:text-indigo"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink
            href={whatsappLink('Hello, I would like to know more about your flats.')}
            look="leaf"
            icon="chat"
          >
            WhatsApp us
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => menu.current?.showModal()}
          aria-haspopup="dialog"
          className="-mr-2 inline-flex min-h-12 items-center gap-2 rounded-sm px-2 font-semibold text-indigo lg:hidden"
        >
          <span className="pt-1">Menu</span>
          <Icon name="menu" className="size-7" />
        </button>
      </div>
      <MobileMenu ref={menu} />
    </header>
  )
}
