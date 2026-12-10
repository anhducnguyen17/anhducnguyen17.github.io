import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { GrowingBar } from './PublicationPrimitives'

const categories = [['True', 65], ['Satire', 55], ['Misleading', 61], ['Imposter', 97], ['False connection', 0], ['Manipulated', 70]]

export default function SilentCategory() {
  const playback = useVisualPlayback()
  return <VisualCard playback={playback} name="silent-category" title="Even silence can become a clue"
    description="Some post types attracted comments much more often than others in this dataset.">
    <span className="visual-label">Share of posts with comments</span>
    <div className="publication-bars">
      {categories.map(([name, value]) => <div className={`publication-bar-row ${value === 0 ? 'silent-row' : ''}`} key={name}>
        <div><span className="visual-chip">{name}</span><strong>{value}%</strong></div>
        <GrowingBar value={value} reducedMotion={playback.reducedMotion} empty={value === 0} />
        {value === 0 && <p className="silent-note">No comments at all, so the silence itself became a clue.</p>}
      </div>)}
    </div>
  </VisualCard>
}
