import { Link } from 'react-router'
import { Logo } from '../components/logo.jsx'
import { navigation, site, whatsappLink } from '../config/site.js'

const linkStyle = 'inline-block py-1 underline-offset-4 hover:text-white hover:underline'

function Column({ title, children }) {
  return (
    <div className="lg:col-span-3">
      <h2 className="mb-2 font-semibold text-white">{title}</h2>
      {children}
    </div>
  )
}

export function SiteFooter({ projects, year }) {
  return (
    <footer className="on-night bg-night text-mist">
      <div className="wrap grid gap-10 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-3">
          <Logo layout="stacked" tone="night" className="h-32 w-auto" />
        </div>
        <Column title="Visit or call">
          <address className="not-italic">
            {site.address.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <ul className="mt-3">
              {site.phones.map(({ number, display }) => (
                <li key={number}>
                  <a href={`tel:${number}`} className={linkStyle}>
                    {display}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className={linkStyle}>
                  {site.email}
                </a>
              </li>
            </ul>
          </address>
        </Column>
        <Column title="Projects">
          <ul>
            {projects.map(({ slug, name }) => (
              <li key={slug}>
                <Link to={`/projects/${slug}`} className={linkStyle}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </Column>
        <Column title="Company">
          <ul>
            {navigation.slice(1).map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className={linkStyle}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.facebook} target="_blank" rel="noreferrer" className={linkStyle}>
                Facebook
              </a>
            </li>
            <li>
              <a href={whatsappLink('Hello')} target="_blank" rel="noreferrer" className={linkStyle}>
                WhatsApp
              </a>
            </li>
          </ul>
        </Column>
      </div>
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-white/15 py-5 text-base">
          <p>
            © {year} {site.legalName}. Established {site.established}.
          </p>
          <Link to="/privacy" className={linkStyle}>
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  )
}
