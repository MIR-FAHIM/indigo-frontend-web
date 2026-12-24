import '@fontsource-variable/anek-latin/standard.css'
import fontFile from '@fontsource-variable/anek-latin/files/anek-latin-latin-standard-normal.woff2?url'
import { useEffect } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import { getRealProjects } from './api/projects.js'
import './app.css'
import { NotFound } from './components/not-found.jsx'
import { ButtonLink } from './components/button.jsx'
import { PageHeader } from './components/page-header.jsx'
import { SmoothScroll } from './components/smooth-scroll.jsx'
import { site } from './config/site.js'
import { SiteFrame } from './layout/site-frame.jsx'

export const links = () => [
  { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
  { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
  { rel: 'preload', href: fontFile, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
]

export async function loader() {
  const projects = await getRealProjects()
  return {
    projects: projects.map(({ slug, name }) => ({ slug, name })),
    year: new Date().getFullYear(),
  }
}

// The footer's list never changes during a visit.
export const shouldRevalidate = () => false

export function Layout({ children }) {
  // Laravel puts share tags into the page of a project or story that is newer than the last build.
  // From here on the page has its own.
  useEffect(() => {
    for (const tag of document.head.querySelectorAll('[data-until-loaded]')) tag.remove()
  }, [])

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <SmoothScroll />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

// Shown while a page that was not built in advance loads its data.
export function HydrateFallback() {
  return (
    <SiteFrame>
      <p className="wrap py-24 text-muted">Loading the page…</p>
    </SiteFrame>
  )
}

export function ErrorBoundary({ error, loaderData }) {
  const missing = isRouteErrorResponse(error) && error.status === 404
  return (
    <SiteFrame {...loaderData}>
      {missing ? (
        <NotFound />
      ) : (
        <PageHeader title="This page did not load">
          <p>
            Check your internet connection and reload the page. If it still does not open, call us on{' '}
            <a href={`tel:${site.phones[0].number}`} className="font-semibold text-indigo underline underline-offset-4">
              {site.phones[0].display}
            </a>
            .
          </p>
          <ButtonLink to="/" className="mt-6">
            Go to the home page
          </ButtonLink>
        </PageHeader>
      )}
    </SiteFrame>
  )
}
