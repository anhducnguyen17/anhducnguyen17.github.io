import { motion as Motion } from 'motion/react'

export function IllustrationNote({ children = 'Illustration: shapes and motion explain the idea, not measured results.' }) {
  return <p className="publication-note">{children}</p>
}

// An entrance has its own lifetime: pausing the story clock never hides a bar.
export function GrowingBar({ value, reducedMotion, classic = false, empty = false }) {
  return <div className={`publication-bar ${empty ? 'publication-bar--empty' : ''}`} aria-hidden="true">
    <Motion.div className={`publication-bar__fill ${classic ? 'publication-bar__fill--classic' : ''}`}
      initial={reducedMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: reducedMotion ? 0 : 1.1 }}
      style={{ width: `${value}%` }} />
  </div>
}

export function AutoButton({ onClick, label }) {
  return <button type="button" className="visual-button" aria-label={label} onClick={onClick}>Auto-play ↻</button>
}
