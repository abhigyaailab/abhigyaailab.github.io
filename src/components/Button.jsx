import { Link } from '../lib/router'

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200'

const variants = {
  primary: 'bg-accent-strong text-white hover:bg-accent',
  secondary:
    'border border-border-strong bg-surface-card text-text-primary hover:border-accent-light hover:text-white',
  ghost: 'text-accent-light hover:text-white',
}

/**
 * Button / link.
 *  - `to`   internal route (client-side navigation)
 *  - `href` external URL or mailto: (external http(s) URLs open in a new tab)
 *  - neither → <button>
 */
export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  onClick,
  type = 'button',
  className = '',
  ...rest
}) {
  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    )
  }

  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  )
}

export function ArrowLink({ to, href, children, className = '' }) {
  const classes = `inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light transition-colors hover:text-white ${className}`
  const content = (
    <>
      {children}
      <span aria-hidden="true">&rarr;</span>
    </>
  )
  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }
  const external = /^https?:/.test(href)
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {content}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  )
}
