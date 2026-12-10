import { useState } from 'react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { AutoButton, IllustrationNote } from './PublicationPrimitives'
import RoomPlan from './RoomPlan'
import { roomLayouts } from './roomGeometry'

export default function LocalView() {
  const playback = useVisualPlayback()
  const [manual, setManual] = useState(null)
  const local = manual ?? (playback.reducedMotion || Math.floor(playback.elapsed / 5500) % 2 === 1)
  const time = playback.reducedMotion ? 2 : playback.elapsed / 3500
  const point = [156 + Math.sin(time) * 66, 113 + Math.cos(time * 0.8) * 36]
  return <VisualCard playback={playback} name="local-view" title="Help AI notice what is nearby"
    description="LGO adds a local view of the nearest air inlet, air outlet and wall."
    status={manual !== null ? 'Manual comparison · the point moves when playback is running' : undefined}>
    <div className="visual-toolbar"><div className="visual-segment" role="group" aria-label="Compare the room view with and without LGO">
      <button type="button" aria-label="Show the whole-room view without LGO" aria-pressed={!local} onClick={() => setManual(false)}>Without LGO</button>
      <button type="button" aria-label="Show nearest vents and wall with LGO" aria-pressed={local} onClick={() => setManual(true)}>With LGO</button>
    </div>{manual !== null && <AutoButton label="Resume automatic local view comparison" onClick={() => { setManual(null); playback.replay() }} />}</div>
    <RoomPlan layout={roomLayouts[0]} reducedMotion={playback.reducedMotion} point={point} local={local} />
    <p className="visual-explanation">LGO always looks for vents separately from walls, so small vents are never drowned out by big walls.</p>
    <IllustrationNote>Illustration: the moving point and connecting lines show how the local view works.</IllustrationNote>
  </VisualCard>
}
