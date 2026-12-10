import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

// One clock per card. Stopping the clock preserves its place and releases the timer.
export default function useVisualPlayback({ duration = Infinity } = {}) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.25 })
  const reducedMotion = useReducedMotion()
  const [elapsed, setElapsed] = useState(0)
  const running = inView && !reducedMotion
  const complete = elapsed >= duration

  useEffect(() => {
    if (!running || complete) return
    let previous = performance.now()
    const timer = window.setInterval(() => {
      const now = performance.now()
      const delta = now - previous
      previous = now
      setElapsed(time => Math.min(time + delta, duration))
    }, 80)
    return () => window.clearInterval(timer)
  }, [running, duration, complete])

  return {
    ref, inView, running, reducedMotion, elapsed,
    replay: () => setElapsed(0),
    seek: time => setElapsed(Math.max(0, Math.min(time, duration))),
    status: reducedMotion ? 'Still view · reduced motion' : !inView ? 'Plays when in view'
      : 'Playing automatically',
  }
}
