import { SiteFooter } from './site-footer.jsx'
import { SiteHeader } from './site-header.jsx'

// The header and footer around every public page.
export function SiteFrame({ projects = [], year, children }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <SiteHeader />
      <main id="content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <SiteFooter projects={projects} year={year} />
    </div>
  )
}

export function SkipLink() {
  return (
    <a
      href="#content"
      className="absolute top-3 left-3 z-30 -translate-y-24 rounded-sm bg-indigo px-4 py-3 font-semibold text-white focus:translate-y-0"
    >
      Skip to content
    </a>
  )
}
