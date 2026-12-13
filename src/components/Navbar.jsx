import { useEffect, useRef, useState } from 'react'
import { navItems } from '../data/siteData'
import { normalisePath } from '../data/routes'
import { Link, useLocation } from '../lib/router'
import Icon from './Icon'
import Logo from './Logo'

function isActive(pathname, to) {
  const target = normalisePath(to.split(/[?#]/)[0])
  const current = normalisePath(pathname)
  return target === '/' ? current === '/' : current.startsWith(target)
}

function DesktopItem({ item, pathname, open, setOpen }) {
  const active = isActive(pathname, item.to)
  const linkClass = `rounded-md px-2.5 py-2 text-sm font-medium transition-colors hover:text-white ${
    active ? 'text-white' : 'text-text-secondary'
  }`

  if (!item.children) {
    return (
      <li>
        <Link to={item.to} className={linkClass} aria-current={active ? 'page' : undefined}>
          {item.label}
        </Link>
      </li>
    )
  }

  const menuId = `menu-${item.label.toLowerCase().replace(/\W+/g, '-')}`
  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(item.label)}
      onMouseLeave={() => setOpen(null)}
    >
      <div className="flex items-center">
        <Link to={item.to} className={`${linkClass} pr-1`} aria-current={active ? 'page' : undefined}>
          {item.label}
        </Link>
        <button
          type="button"
          className="rounded-md p-1 text-text-muted hover:text-white"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${item.label} submenu`}
          onClick={() => setOpen(open ? null : item.label)}
        >
          <Icon name="chevron" className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      <div
        id={menuId}
        className={`absolute left-0 top-full z-50 pt-2 ${open ? 'block' : 'hidden'}`}
      >
        <ul className="w-80 rounded-xl border border-border-strong bg-surface-elevated p-2 shadow-2xl shadow-black/40">
          {item.children.map((child) => (
            <li key={child.to}>
              <Link
                to={child.to}
                onClick={() => setOpen(null)}
                className="block rounded-lg px-3 py-2.5 text-sm text-text-secondary transition-colors hover:bg-surface-card hover:text-white"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

function MobileItem({ item, pathname, close }) {
  const [expanded, setExpanded] = useState(false)
  const active = isActive(pathname, item.to)
  const linkClass = `block flex-1 rounded-md px-3 py-3 text-base font-medium ${
    active ? 'text-white' : 'text-text-secondary'
  } hover:bg-surface-card hover:text-white`

  return (
    <li className="border-b border-border/60 last:border-0">
      <div className="flex items-center">
        <Link to={item.to} onClick={close} className={linkClass} aria-current={active ? 'page' : undefined}>
          {item.label}
        </Link>
        {item.children && (
          <button
            type="button"
            className="rounded-md p-3 text-text-muted hover:text-white"
            aria-expanded={expanded}
            aria-label={`${expanded ? 'Hide' : 'Show'} ${item.label} pages`}
            onClick={() => setExpanded((v) => !v)}
          >
            <Icon name="chevron" className={`h-5 w-5 transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
      {item.children && expanded && (
        <ul className="mb-3 ml-3 border-l border-border pl-3">
          {item.children.map((child) => (
            <li key={child.to}>
              <Link
                to={child.to}
                onClick={close}
                className="block rounded-md px-3 py-2 text-sm text-text-secondary hover:text-white"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  )
}

export default function Navbar() {
  const { pathname, search, hash } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on navigation.
  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [pathname, search, hash])

  // Escape closes menus; clicking outside closes desktop dropdowns.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpenMenu(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const solid = scrolled || mobileOpen

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        solid ? 'border-b border-border bg-surface/95 backdrop-blur' : 'border-b border-transparent bg-surface/60 backdrop-blur-sm'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0" aria-label="Abhigya AI Lab — home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navItems.map((item) => (
            <DesktopItem
              key={item.label}
              item={item}
              pathname={pathname}
              open={openMenu === item.label}
              setOpen={setOpenMenu}
            />
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/contact/?topic=consulting"
            className="hidden rounded-lg bg-accent-strong px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent sm:inline-flex"
          >
            Discuss an AI Project
          </Link>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-text-secondary hover:bg-surface-card hover:text-white xl:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-surface xl:hidden"
        >
          <ul className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <MobileItem key={item.label} item={item} pathname={pathname} close={() => setMobileOpen(false)} />
            ))}
          </ul>
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pb-6 sm:flex-row sm:px-6">
            <Link
              to="/contact/?topic=consulting"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-accent-strong px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Discuss an AI Project
            </Link>
            <Link
              to="/contact/?topic=professional-training"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-border-strong px-4 py-3 text-center text-sm font-semibold text-text-primary"
            >
              Training Enquiry
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
