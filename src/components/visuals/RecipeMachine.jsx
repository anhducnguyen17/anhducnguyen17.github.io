import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { IllustrationNote } from './PublicationPrimitives'

const settings = ['Solvent 1', 'Solvent 2', 'Ratio', 'Temperature', 'Time']

export default function RecipeMachine() {
  const playback = useVisualPlayback()
  const time = playback.reducedMotion ? 4500 : playback.elapsed % 12000
  const good = time < 6000
  const progress = playback.reducedMotion ? 1 : Math.min((time % 6000) / 2200, 1)
  const ready = progress === 1
  return <VisualCard playback={playback} name="recipe-machine" title="A recipe changes the crystal layer"
    description="Different settings can turn the same starting film into very different surfaces.">
    <div className="recipe-dials">
      {settings.map((setting, index) => <div className="recipe-dial" key={setting}>
        <span className="recipe-dial__face" aria-hidden="true"><i style={{ transform: `rotate(${(-110 + progress * (good ? 130 + index * 15 : 245 - index * 20))}deg)` }} /></span>
        <span>{setting}</span>
      </div>)}
    </div>
    <div className="recipe-transformation">
      <span className="visual-chip">{good ? 'Good recipe' : 'Bad recipe'}</span>
      <div className={`recipe-film ${ready ? good ? 'recipe-film--good' : 'recipe-film--bad' : ''}`}>
        <span>ZnO film</span>
        <div className="recipe-crystals" aria-hidden="true" style={{ opacity: progress }}>
          {Array.from({ length: 24 }, (_, index) => <i key={index} />)}
        </div>
      </div>
      <strong className={`visual-result ${good ? 'visual-result--good' : 'visual-result--bad'}`}>
        {ready ? good ? '✓ High quality' : '✗ Low quality' : 'Changing the settings…'}
      </strong>
      <span className="publication-muted">{ready ? good ? 'A smooth, even crystal layer' : 'Holes and cracks in the layer' : 'The film is transforming'}</span>
    </div>
    <IllustrationNote>Illustration: settings are not real experimental values.</IllustrationNote>
  </VisualCard>
}
