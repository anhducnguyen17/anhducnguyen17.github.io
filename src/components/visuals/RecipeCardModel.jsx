import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { IllustrationNote } from './PublicationPrimitives'

const rows = ['Solvent 1: Methanol', 'Solvent 2: Water', 'Ratio: 2', 'Temperature: 60 °C', 'Time: 3 h']

export default function RecipeCardModel() {
  const playback = useVisualPlayback()
  const time = playback.reducedMotion ? 6500 : playback.elapsed % 8500
  const typed = Math.min(Math.floor(time / 650), rows.length)
  const answered = time >= 4300
  return <VisualCard playback={playback} name="recipe-card-model" title="Read the recipe. Predict the outcome."
    description="A small language model reads the conditions and predicts the film quality.">
    <div className="recipe-pipeline">
      <div className="recipe-card">
        <span className="visual-label">Recipe · Table I</span>
        {rows.map((row, index) => <p className={typed > index ? 'recipe-line recipe-line--typed' : 'recipe-line'} key={row}>
          <span>{row.slice(0, playback.reducedMotion ? row.length : Math.floor(Math.max(0, Math.min(1, (time - index * 650) / 500)) * row.length))}</span>
        </p>)}
      </div>
      <span className={`recipe-flow ${typed === rows.length ? 'recipe-flow--active' : ''}`} aria-hidden="true">→<i /></span>
      <div className="recipe-model-chip"><span aria-hidden="true">▦</span><strong>Small language model</strong></div>
      <span className="recipe-flow" aria-hidden="true">→</span>
      <div className="recipe-answer"><span className="visual-label">Predicted quality</span>
        <strong className={answered ? 'recipe-answer__high' : ''}>{answered ? 'High' : 'Reading…'}</strong>
      </div>
    </div>
    <p className="visual-explanation">This recipe and its High outcome are a real row from the paper’s Table I.</p>
    <IllustrationNote>Illustration of the reading process; recipe values are from Table I.</IllustrationNote>
  </VisualCard>
}
