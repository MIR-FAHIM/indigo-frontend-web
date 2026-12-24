import { useEffect } from 'react'
import { Link, Outlet, useLocation, useNavigation, useRevalidator } from 'react-router'
import { adminGet, adminMeta, ask } from '../../admin/client.js'
import { hasUnsavedWork } from '../../admin/unsaved-work.js'
import { Button } from '../../components/button.jsx'
import { Icon } from '../../components/icon.jsx'
import { Logo } from '../../components/logo.jsx'
import { SkipLink } from '../../layout/site-frame.jsx'

export const meta = adminMeta('Admin')

export const clientLoader = ({ request }) => adminGet(request, '/me')

const pages = [
  { to: '/admin', label: 'Today', icon: 'today' },
  { to: '/admin/flats', label: 'Flats', icon: 'floors' },
  { to: '/admin/messages', label: 'Messages', icon: 'chat' },
  { to: '/admin/projects', label: 'Projects', icon: 'building', also: ['/admin/project', '/admin/new-project'] },
  { to: '/admin/media', label: 'Media', icon: 'picture', also: ['/admin/news', '/admin/story'] },
]

function Count({ children }) {
  return (
    <span className="block min-w-6 rounded-sm bg-leaf px-1.5 pt-1 pb-0.5 text-center text-sm leading-none font-bold text-night">
      {children}
      <span className="sr-only"> new</span>
    </span>
  )
}

const useHere = () => useLocation().pathname.replace(/\/$/, '')

// Along the bottom on a phone, where the thumb is. In the header on a computer.
function PanelMenu({ newMessages }) {
  const here = useHere()
  return (
    <nav
      aria-label="Panel"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white lg:static lg:h-full lg:border-0"
    >
      <ul className="grid grid-cols-5 lg:flex lg:h-full lg:gap-7 xl:gap-9">
        {pages.map(({ to, label, icon, also }) => (
          <li key={to} className="flex">
            <Link
              to={to}
              aria-current={here === to || also?.includes(here) ? 'page' : undefined}
              className="flex min-h-16 flex-1 flex-col items-center justify-center gap-0.5 border-t-4 border-transparent pb-1 text-base font-medium font-stretch-85% text-muted transition-colors hover:text-indigo aria-[current=page]:border-leaf aria-[current=page]:text-indigo lg:flex-row lg:gap-2 lg:border-y-4 lg:pt-1 lg:pb-0 lg:text-[1.0625rem] lg:font-stretch-100% lg:text-ink lg:aria-[current=page]:border-t-transparent"
            >
              <span className="relative lg:hidden">
                <Icon name={icon} className="size-6" />
                {to === '/admin/messages' && newMessages > 0 && (
                  <span className="absolute -top-1.5 left-4">
                    <Count>{newMessages}</Count>
                  </span>
                )}
              </span>
              {label}
              {to === '/admin/messages' && newMessages > 0 && (
                <span className="-mt-1 hidden lg:block">
                  <Count>{newMessages}</Count>
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

// Coming back to the panel after a call shows what is new. Without internet the page stays as it was.
function useFreshOnReturn() {
  const { revalidate } = useRevalidator()
  useEffect(() => {
    async function refresh() {
      if (document.hidden || hasUnsavedWork()) return
      const response = await ask('/me').catch(() => null)
      if (response && response.status < 500) revalidate()
    }
    document.addEventListener('visibilitychange', refresh)
    return () => document.removeEventListener('visibilitychange', refresh)
  }, [revalidate])
}

function PanelFrame({ menu, children }) {
  const here = useHere()
  return (
    <div className="min-h-dvh">
      <SkipLink />
      <header className="sticky top-0 z-20 border-b border-line bg-white">
        <div className="wrap flex h-16 items-center justify-between gap-2 lg:h-20 lg:gap-6">
          <Link to="/admin" className="shrink-0 rounded-sm">
            <Logo className="h-9 w-auto lg:h-12" />
          </Link>
          {menu}
          <div className="-mr-3 flex items-center sm:gap-2 lg:mr-0">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center px-2 font-semibold text-indigo underline-offset-4 hover:underline"
            >
              <span className="hidden xl:inline">See the&nbsp;</span>
              <span className="first-letter:uppercase xl:first-letter:lowercase">website</span>
            </a>
            {menu && (
              <Link
                to="/admin/account"
                aria-label="Account"
                aria-current={['/admin/account', '/admin/people'].includes(here) ? 'page' : undefined}
                className="grid size-12 place-items-center rounded-sm text-indigo transition-colors hover:bg-sky aria-[current=page]:bg-sky"
              >
                <Icon name="person" className="size-6" />
              </Link>
            )}
          </div>
        </div>
      </header>
      <main id="content" tabIndex={-1} className="wrap pt-7 pb-28 outline-none lg:pt-12 lg:pb-20">
        {children}
      </main>
    </div>
  )
}

export function HydrateFallback() {
  return (
    <PanelFrame>
      <p className="text-muted">Loading…</p>
    </PanelFrame>
  )
}

export function ErrorBoundary() {
  return (
    <PanelFrame>
      <h1 className="display text-4xl text-indigo">The panel did not load</h1>
      <p className="mt-4 text-lg">Check your internet connection, then try again.</p>
      <Button className="mt-6" onClick={() => window.location.reload()}>
        Try again
      </Button>
    </PanelFrame>
  )
}

export default function Frame({ loaderData: person }) {
  const isLoading = useNavigation().state === 'loading'
  useFreshOnReturn()
  return (
    <PanelFrame menu={<PanelMenu newMessages={person.new_messages} />}>
      <div className={`transition-opacity delay-150 ${isLoading ? 'opacity-50' : ''}`} aria-busy={isLoading}>
        <Outlet />
      </div>
    </PanelFrame>
  )
}
