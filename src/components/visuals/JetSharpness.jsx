import { motion as Motion } from 'motion/react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { IllustrationNote } from './PublicationPrimitives'

export default function JetSharpness() {
  const playback = useVisualPlayback({ duration: 3200 })
  return <VisualCard playback={playback} name="jet-sharpness" title="Keep the air jet in focus"
    description="A local view helps the model keep the shape of the fast air near a vent.">
    <div className="jet-comparison">
      <div><strong>Without LGO</strong><div className="jet-panel"><span className="jet-vent">Vent</span><div className="jet-column jet-column--diffuse" /><span className="jet-panel__caption">Soft, diffuse blur</span></div></div>
      <div><strong>With LGO</strong><div className="jet-panel"><span className="jet-vent">Vent</span>
        <Motion.div className="jet-column jet-column--sharp" initial={playback.reducedMotion ? false : { filter: 'blur(12px)', scaleX: 1.65 }}
          whileInView={{ filter: 'blur(0px)', scaleX: 1 }} viewport={{ once: true }}
          transition={{ duration: playback.reducedMotion ? 0 : 2.2 }} />
        <span className="jet-panel__caption">A well-defined jet</span></div></div>
    </div>
    <p className="jet-colour-key"><i aria-hidden="true" />Warm colours = fast air</p>
    <span className="visual-chip jet-speed">Seconds instead of ~30 minutes of simulation</span>
    <IllustrationNote>Illustration (not a result from the paper).</IllustrationNote>
  </VisualCard>
}
