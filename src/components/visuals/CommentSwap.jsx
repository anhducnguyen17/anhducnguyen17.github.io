import { useState } from 'react'
import { motion as Motion } from 'motion/react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { AutoButton, IllustrationNote } from './PublicationPrimitives'

// Gains relative to no comments, provided in the brief. They set the geometry,
// while the visitor sees the finding in words rather than raw scores.
const rounds = [
  { name: 'Its own comments', gain: 0.081, verdict: 'Helps', note: 'The detector does better with the post’s own comments.', comments: ['A comment about this post', 'A reply to this discussion'] },
  { name: 'A random post’s comments', gain: -0.056, verdict: 'Hurts', note: 'Unrelated comments are worse than having no comments.', comments: ['A comment from elsewhere', 'A reply from a different discussion'] },
  { name: 'Comments from another post of the same type', gain: 0.083, verdict: 'Just as good', note: 'Just as good — it didn’t need these comments.', comments: ['Another discussion of the same type', 'A familiar-looking reply'] },
]

export default function CommentSwap() {
  const playback = useVisualPlayback()
  const [manual, setManual] = useState(null)
  const index = manual ?? (playback.reducedMotion ? 2 : Math.floor(playback.elapsed / 5500) % 3)
  const round = rounds[index]
  const baseline = 48
  const end = baseline + round.gain * 450
  return <VisualCard playback={playback} name="comment-swap" title="Keep the post. Swap the comments."
    description="If another post’s comments work just as well, the detector may be using a pattern.">
    <div className="swap-controls" role="group" aria-label="Comment swap experiment rounds">
      {rounds.map((item, i) => <button type="button" className="visual-button" key={item.name} aria-label={`Show ${item.name.toLowerCase()}`} aria-pressed={i === index} onClick={() => setManual(i)}>{['Own', 'Random', 'Same type'][i]}</button>)}
      {manual !== null && <AutoButton label="Resume automatic comment swapping" onClick={() => { setManual(null); playback.replay() }} />}
    </div>
    <div className="swap-post"><span className="visual-label">The post stays the same</span>
      <strong>Headline about an event</strong><div className="swap-image" aria-label="Generic grey image placeholder"><span aria-hidden="true">▧</span></div>
      <div className="swap-comments-window"><div className="swap-comments" key={index}>
        <strong>{round.name}</strong>{round.comments.map(comment => <p key={comment}><span aria-hidden="true" />{comment}</p>)}
      </div></div>
    </div>
    <div className="swap-meter" role="img" aria-label={`${round.name}: ${round.verdict.toLowerCase()} compared with no comments. Own and same-type comments help about equally; random comments hurt.`}>
      <div className="swap-meter__words"><span>Hurts</span><span>Helps</span></div>
      <div className="swap-meter__track">
        <Motion.div className={`swap-meter__fill ${round.gain < 0 ? 'swap-meter__fill--bad' : ''}`}
          initial={playback.reducedMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }}
          viewport={{ once: true }} transition={{ duration: playback.reducedMotion ? 0 : 0.8 }}
          style={{ left: `${Math.min(baseline, end)}%`, width: `${Math.abs(end - baseline)}%`, transformOrigin: round.gain < 0 ? 'right' : 'left' }} />
        <i className="swap-meter__baseline" style={{ left: `${baseline}%` }} />
        <i className="swap-meter__marker" style={{ left: `${end}%` }} />
      </div>
      <span className="swap-meter__baseline-label" style={{ marginLeft: `${baseline}%` }}>No comments</span>
    </div>
    <p className={`swap-verdict ${index === 1 ? 'swap-verdict--bad' : ''}`}><strong>{round.verdict}</strong><span>{round.note}</span></p>
    <IllustrationNote>Illustration: a generic mock post. The meter shows the paper’s relative gains, not a score for this post.</IllustrationNote>
  </VisualCard>
}
