import { useLayoutEffect, useRef, useSyncExternalStore } from 'react'

// Path-based routing: /, /work-experience[/<id>], /publications[/<id>].
// The build writes a real index.html for every route (see vite.config.js), so
// these URLs also open directly on GitHub Pages / Vercel.

const ROUTE_EVENT = 'routechange'
const ROUTE_PATTERN = /^\/(work-experience|publications)(?:\/([^/]+))?\/?$/

// Old links used hash routes (#/publications/lgo). Rewrite them once on load.
if (typeof window !== 'undefined' && window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1))
}

export function navigate(path) {
  if (path === window.location.pathname) return
  window.history.pushState(null, '', path)
  window.dispatchEvent(new Event(ROUTE_EVENT))
}

export function isInternalRoute(href) {
  return href === '/' || ROUTE_PATTERN.test(href)
}

function subscribe(onChange) {
  window.addEventListener('popstate', onChange)
  window.addEventListener(ROUTE_EVENT, onChange)
  return () => {
    window.removeEventListener('popstate', onChange)
    window.removeEventListener(ROUTE_EVENT, onChange)
  }
}

function getPath() {
  return window.location.pathname
}

export default function useRoute() {
  const path = useSyncExternalStore(subscribe, getPath, () => '/')
  const match = ROUTE_PATTERN.exec(path)
  const page = match?.[1] ?? 'home'
  const id = match?.[2]
  const previousPath = useRef(path)

  useLayoutEffect(() => {
    if (previousPath.current !== path) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    previousPath.current = path
  }, [path])

  return { page, id }
}
