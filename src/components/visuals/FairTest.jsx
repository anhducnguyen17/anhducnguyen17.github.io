import { motion as Motion } from 'motion/react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { IllustrationNote } from './PublicationPrimitives'

const piles = Array.from({ length: 10 }, (_, index) => index < 8 ? 7 : 6)

export default function FairTest() {
  const playback = useVisualPlayback()
  const round = playback.reducedMotion ? 9 : Math.floor(Math.max(0, playback.elapsed - 1800) / 2300) % 10
  return <VisualCard playback={playback} name="fair-test" title="Give every experiment a fair test"
    description="Learn from most experiments, then check predictions on a group kept out of training.">
    <div className="fair-test-heading"><strong>Round {round + 1} of 10</strong><span className="visual-chip">68 experiments</span></div>
    <div className="fair-test-piles">
      {piles.map((count, pile) => <div className={`fair-test-pile ${pile === round ? 'fair-test-pile--test' : ''}`} key={pile}>
        <span className="fair-test-pile__name">{pile === round ? 'Test' : 'Learn'}</span>
        <div className="fair-test-dots">
          {Array.from({ length: count }, (_, index) => <Motion.i key={index}
            initial={playback.reducedMotion ? false : { x: ((pile * 7 + index) % 5 - 2) * 12, y: 24 - (index % 4) * 15, opacity: 0 }}
            whileInView={{ x: 0, y: 0, opacity: 1 }} viewport={{ once: true }}
            transition={{ duration: playback.reducedMotion ? 0 : 0.7, delay: playback.reducedMotion ? 0 : (pile + index) * 0.035 }} />)}
        </div>
      </div>)}
    </div>
    <div className="publication-legend"><span><i className="publication-swatch publication-swatch--test" />Test (never seen)</span><span><i className="publication-swatch" />Learn from these</span></div>
    <p className="visual-explanation">Every experiment gets a turn as the unseen test.</p>
    <IllustrationNote>Illustration: the dots show how the groups take turns, not the paper’s actual group assignments.</IllustrationNote>
  </VisualCard>
}
