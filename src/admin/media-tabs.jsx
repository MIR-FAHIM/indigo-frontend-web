import { Link } from 'react-router'

const tabs = [
  { key: 'photos', label: 'Photos', to: '/admin/media' },
  { key: 'videos', label: 'Videos', to: '/admin/media?show=videos' },
  { key: 'news', label: 'News', to: '/admin/news' },
]

// The three parts of the Media page, as on the website.
export function MediaTabs({ current }) {
  return (
    <nav aria-label="Media" className="mb-7 lg:mb-9">
      <ul className="flex gap-2">
        {tabs.map(({ key, label, to }) => (
          <li key={key}>
            <Link
              to={to}
              aria-current={key === current ? 'page' : undefined}
              className="flex min-h-12 items-center rounded-sm border border-muted/50 px-4 pt-0.5 font-semibold transition-colors hover:border-indigo aria-[current]:border-indigo aria-[current]:bg-indigo aria-[current]:text-white sm:px-5"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
