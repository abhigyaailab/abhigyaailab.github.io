import { contactInfo, navItems, site } from '../data/siteData'
import { Link } from '../lib/router'
import Icon from './Icon'
import Logo from './Logo'

const columns = navItems.filter((i) => i.children)
const companyLinks = [
  { label: 'Case Studies', to: '/case-studies/' },
  { label: 'Blog', to: '/blog/' },
  { label: 'About', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
]

export function SocialLinks({ className = '' }) {
  const links = [
    { name: 'LinkedIn', href: contactInfo.linkedin, icon: 'linkedin' },
    { name: 'GitHub', href: contactInfo.github, icon: 'github' },
    contactInfo.youtube && { name: 'YouTube', href: contactInfo.youtube, icon: 'youtube' },
  ].filter(Boolean)
  return (
    <ul className={`flex gap-3 ${className}`}>
      {links.map((l) => (
        <li key={l.name}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:border-border-strong hover:text-white"
          >
            <Icon name={l.icon} className="h-5 w-5" />
            <span className="sr-only">{l.name} (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface-elevated">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">{site.tagline}</p>
            <a
              href={`mailto:${contactInfo.email}`}
              className="mt-4 inline-block text-sm font-medium text-accent-light hover:text-white"
            >
              {contactInfo.email}
            </a>
            <SocialLinks className="mt-5" />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {columns.map((col) => (
              <nav key={col.label} aria-label={`${col.label} pages`}>
                <h2 className="text-sm font-semibold text-text-primary">
                  <Link to={col.to} className="hover:text-accent-light">
                    {col.label}
                  </Link>
                </h2>
                <ul className="mt-3 space-y-2">
                  {col.children.map((c) => (
                    <li key={c.to}>
                      <Link to={c.to} className="text-sm text-text-muted hover:text-text-primary">
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <nav aria-label="Company pages">
              <h2 className="text-sm font-semibold text-text-primary">Company</h2>
              <ul className="mt-3 space-y-2">
                {companyLinks.map((c) => (
                  <li key={c.to}>
                    <Link to={c.to} className="text-sm text-text-muted hover:text-text-primary">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-sm text-text-muted">
          <p>Copyright &copy; {new Date().getFullYear()} Abhigya AI Lab. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
