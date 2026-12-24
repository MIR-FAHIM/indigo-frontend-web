import { Link } from 'react-router'
import { Icon } from './icon.jsx'

const styles = {
  primary: 'border-transparent bg-indigo text-white hover:bg-indigo-dark',
  leaf: 'border-transparent bg-leaf text-night hover:bg-[#abd016]',
  outline: 'border-indigo/35 text-indigo hover:border-indigo hover:bg-sky',
  night: 'border-white/30 text-white hover:border-white hover:bg-white/10',
  dark: 'border-transparent bg-night text-white hover:bg-indigo-dark',
  darkOutline: 'border-night/50 text-night hover:border-night hover:bg-night/8',
}

const classesFor = (look, className) =>
  `inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-sm border px-5 pt-0.5 font-semibold transition-colors disabled:cursor-default disabled:opacity-40 ${styles[look]} ${className}`

function Content({ icon, children }) {
  return (
    <>
      {icon && <Icon name={icon} className="-mt-0.5 size-5" />}
      {children}
    </>
  )
}

export function Button({ look = 'primary', icon, className = '', children, ...button }) {
  return (
    <button className={classesFor(look, className)} {...button}>
      <Content icon={icon}>{children}</Content>
    </button>
  )
}

// A link that looks like a button. Pass `to` for a page or a section of this page, because
// the router and the browser would otherwise both try to set the scroll position.
// Pass `href` for anything outside the site.
export function ButtonLink({ to, href, look = 'primary', icon, className = '', children }) {
  const classes = classesFor(look, className)
  const content = <Content icon={icon}>{children}</Content>
  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }
  const opensNewTab = href.startsWith('http')
  return (
    <a href={href} className={classes} {...(opensNewTab && { target: '_blank', rel: 'noreferrer' })}>
      {content}
    </a>
  )
}
