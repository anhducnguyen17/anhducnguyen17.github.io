import { useState } from 'react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { AutoButton, IllustrationNote } from './PublicationPrimitives'

export default function EvidenceVsFingerprint() {
  const playback = useVisualPlayback({ duration: 4500 })
  const [manual, setManual] = useState(null)
  const fingerprint = manual ?? (playback.reducedMotion || playback.elapsed >= 3500)
  return <VisualCard playback={playback} name="evidence-vs-fingerprint" title="A clue, or a familiar pattern?"
    description="Comments can reveal a specific problem, or simply resemble a familiar kind of post."
    status={manual !== null ? 'Manual view · choose an explanation' : undefined}>
    <div className="visual-toolbar">
      <div className="visual-segment" role="group" aria-label="Compare explanations for useful comments">
        <button type="button" aria-label="Highlight evidence about the specific post" aria-pressed={!fingerprint} onClick={() => setManual(false)}>Evidence</button>
        <button type="button" aria-label="Highlight the comment section fingerprint" aria-pressed={fingerprint} onClick={() => setManual(true)}>Fingerprint</button>
      </div>
      {manual !== null && <AutoButton label="Replay the evidence and fingerprint explanation" onClick={() => { setManual(null); playback.replay() }} />}
    </div>
    <div className="evidence-comparison">
      <div className={`evidence-card ${!fingerprint ? 'evidence-card--selected' : ''}`}>
        <strong>Evidence 🔍</strong><div className="evidence-post">A post’s photo and headline</div>
        <span className="evidence-pointer" aria-hidden="true">↑</span>
        <blockquote>“That photo is from a different event”</blockquote>
        <p>Points at a specific mismatch.</p>
      </div>
      <div className={`evidence-card ${fingerprint ? 'evidence-card--selected' : ''}`}>
        <strong>Fingerprint 🧬</strong>
        <div className="comment-fingerprint" aria-hidden="true"><i /><i /><span>?</span><i /><i /><span>??</span></div>
        <p>The overall style hints at the post type.</p>
      </div>
    </div>
    <p className="visual-explanation"><strong>{fingerprint ? 'What we found in this dataset' : 'The usual explanation'}</strong><br />
      {fingerprint ? 'The familiar pattern mattered more than these particular comments.' : 'People notice a problem with this particular post.'}</p>
    <IllustrationNote>Illustration: the post, comment and shapes are generic examples.</IllustrationNote>
  </VisualCard>
}
