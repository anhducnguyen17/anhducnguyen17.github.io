import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { IllustrationNote } from './PublicationPrimitives'
import RoomPlan from './RoomPlan'
import { roomLayouts } from './roomGeometry'

export default function RoomVents() {
  const playback = useVisualPlayback()
  const index = playback.reducedMotion ? 2 : Math.floor(playback.elapsed / 6000) % roomLayouts.length
  return <VisualCard playback={playback} name="room-vents" title="Move the vents. Change the airflow."
    description="Air enters through supply vents and travels toward the return vents.">
    <span className="visual-label">Room seen from above · ceiling plan</span>
    <RoomPlan layout={roomLayouts[index]} reducedMotion={playback.reducedMotion} airflow />
    <p className="visual-explanation">Moving the vents changes how air moves through the whole room.</p>
    <IllustrationNote>Illustration: paths explain the idea; they are not an airflow simulation.</IllustrationNote>
  </VisualCard>
}
