import { Link } from 'react-router'

// Links in a page header to the sections below, as { id, label, count }.
export function JumpLinks({ links, tone = 'light' }) {
  const colour = tone === 'night' ? 'text-white hover:decoration-white' : 'text-indigo hover:decoration-indigo'
  return (
    <ul className="flex flex-wrap gap-x-3.5 gap-y-2 sm:gap-x-7">
      {links.map(({ id, label, count }) => (
        <li key={id}>
          <Link
            to={`#${id}`}
            className={`inline-block py-1 font-semibold underline decoration-leaf decoration-3 underline-offset-6 ${colour}`}
          >
            {label} ({count})
          </Link>
        </li>
      ))}
    </ul>
  )
}
