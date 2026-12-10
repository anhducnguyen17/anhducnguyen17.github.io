import { useId } from 'react'
import './visuals.css'
import './publicationVisuals.css'

export default function VisualCard({ playback, name, title, description, children, status }) {
  const titleId = useId()
  const { ref: cardRef, inView, running, reducedMotion, status: playbackStatus } = playback
  return (
    <div className={`ai-visual ai-visual--${name}`} ref={cardRef}
      role="group" aria-labelledby={titleId}
      data-in-view={inView} data-running={running} data-reduced={Boolean(reducedMotion)}>
      <div className="ai-visual__heading">
        <h4 id={titleId}>{title}</h4>
        <p>{description}</p>
      </div>
      {children}
      <p className="ai-visual__playback">{status || playbackStatus}</p>
    </div>
  )
}
