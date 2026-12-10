import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './PillNav.css'

function ItemLabel({ item }) {
  const Icon = item.icon
  return <>{Icon && <Icon aria-hidden="true" />}<span>{item.label}</span></>
}

export default function PillNav({ items, activeHref, className = '', ease = 'power3.out' }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navRef = useRef(null)
  const menuRef = useRef(null)
  const hamburgerRef = useRef(null)
  const timelines = useRef([])
  const tweens = useRef([])

  useEffect(() => {
    const closeMenu = () => setIsMobileMenuOpen(false)
    const handleKey = event => {
      if (event.key === 'Escape') {
        closeMenu()
        hamburgerRef.current?.focus()
      }
    }
    const handleOutside = event => {
      if (!navRef.current?.contains(event.target)) closeMenu()
    }
    window.addEventListener('popstate', closeMenu)
    document.addEventListener('keydown', handleKey)
    document.addEventListener('pointerdown', handleOutside)
    return () => {
      window.removeEventListener('popstate', closeMenu)
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('pointerdown', handleOutside)
    }
  }, [])

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const layout = () => {
        timelines.current.forEach(timeline => timeline.kill())
        tweens.current.forEach(tween => tween?.kill())
        timelines.current = [...navRef.current.querySelectorAll('.pill')].map(pill => {
          const circle = pill.querySelector('.hover-circle')
          const label = pill.querySelector('.pill-label')
          const hover = pill.querySelector('.pill-label-hover')
          const { width, height } = pill.getBoundingClientRect()
          const radius = ((width * width) / 4 + height * height) / (2 * height)
          const diameter = Math.ceil(2 * radius) + 2
          const delta = Math.ceil(radius - Math.sqrt(Math.max(0, radius * radius - width * width / 4))) + 1
          gsap.set(circle, {
            width: diameter, height: diameter, bottom: -delta,
            xPercent: -50, scale: 0, transformOrigin: `50% ${diameter - delta}px`,
          })
          gsap.set(label, { y: 0 })
          gsap.set(hover, { y: height + 12, opacity: 0 })
          return gsap.timeline({ paused: true })
            .to(circle, { scale: 1.2, duration: 1, ease }, 0)
            .to(label, { y: -(height + 8), duration: 1, ease }, 0)
            .to(hover, { y: 0, opacity: 1, duration: 1, ease }, 0)
        })
      }
      layout()
      // ResizeObserver also handles font loading and desktop/mobile switches.
      const observer = new ResizeObserver(layout)
      observer.observe(navRef.current)
      return () => {
        observer.disconnect()
        tweens.current.forEach(tween => tween?.kill())
        timelines.current.forEach(timeline => timeline.kill())
        timelines.current = []
      }
    })
    return () => media.revert()
  }, [items, ease])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const context = gsap.context(() => {
      const lines = hamburgerRef.current.querySelectorAll('.hamburger-line')
      gsap.to(lines[0], { rotation: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 3 : 0, duration: reducedMotion ? 0 : 0.2 })
      gsap.to(lines[1], { rotation: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -3 : 0, duration: reducedMotion ? 0 : 0.2 })
      if (isMobileMenuOpen) {
        gsap.fromTo(menuRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: reducedMotion ? 0 : 0.2, ease })
      }
    }, navRef)
    return () => context.revert()
  }, [isMobileMenuOpen, ease])

  function animatePill(index, enter) {
    const timeline = timelines.current[index]
    if (!timeline || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    tweens.current[index]?.kill()
    tweens.current[index] = timeline.tweenTo(enter ? timeline.duration() : 0, {
      duration: enter ? 0.3 : 0.2, ease, overwrite: 'auto',
    })
  }

  // Route changes are handled by the document-level link handler in App.jsx.
  function navigate() {
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="pill-nav-container" ref={navRef}>
      <nav className={`pill-nav ${className}`} aria-label="Primary">
        <div className="pill-nav-items desktop-only">
          <ul className="pill-list">
            {items.map((item, index) => (
              <li key={item.href}>
                <a href={item.href} className={`pill${activeHref === item.href ? ' is-active' : ''}`}
                  aria-current={activeHref === item.href ? 'page' : undefined}
                  onClick={navigate}
                  onMouseEnter={() => animatePill(index, true)} onMouseLeave={() => animatePill(index, false)}
                  onFocus={() => animatePill(index, true)} onBlur={() => animatePill(index, false)}>
                  <span className="hover-circle" aria-hidden="true" />
                  <span className="label-stack">
                    <span className="pill-label"><ItemLabel item={item} /></span>
                    <span className="pill-label-hover" aria-hidden="true"><ItemLabel item={item} /></span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <button className="mobile-menu-button" type="button" ref={hamburgerRef}
          aria-label="Toggle menu" aria-expanded={isMobileMenuOpen} aria-controls="primary-mobile-menu"
          onClick={() => setIsMobileMenuOpen(open => !open)}>
          <span className="hamburger-line" /><span className="hamburger-line" />
        </button>
        <div id="primary-mobile-menu" className="mobile-menu-popover" hidden={!isMobileMenuOpen} ref={menuRef}>
          <ul className="mobile-menu-list">
            {items.map(item => (
              <li key={item.href}>
                <a href={item.href} className={`mobile-menu-link${activeHref === item.href ? ' is-active' : ''}`}
                  aria-current={activeHref === item.href ? 'page' : undefined} onClick={navigate}>
                  <ItemLabel item={item} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  )
}
