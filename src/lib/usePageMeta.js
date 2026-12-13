import { useEffect } from 'react'
import { site } from '../data/siteData'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

/** Keeps title, description, canonical and Open Graph tags in sync with the route. */
export function usePageMeta({ title, description, path }) {
  useEffect(() => {
    if (!title) return
    const url = site.url + (path ?? window.location.pathname)
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', url)
  }, [title, description, path])
}
