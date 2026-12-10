import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { GrowingBar } from './PublicationPrimitives'

const scores = [['TinyLlama', 93], ['Qwen2', 93], ['Best classic methods', 93], ['Gemma 2B', 91], ['Phi-2', 86]]

export default function ZnoScoreboard() {
  const playback = useVisualPlayback()
  return <VisualCard playback={playback} name="zno-scoreboard" title="Small models, strong predictions"
    description="The top language models matched the best classic methods on film quality.">
    <div className="publication-bars">
      {scores.map(([name, value]) => <div className="publication-bar-row" key={name}>
        <div><span>{name}</span><strong>{value}%</strong></div>
        <GrowingBar value={value} reducedMotion={playback.reducedMotion} classic={name === 'Best classic methods'} />
      </div>)}
    </div>
    <div className="publication-legend"><span><i className="publication-swatch" />Language model</span><span><i className="publication-swatch publication-swatch--classic" />Classic method</span></div>
    <p className="visual-explanation">Share of experiments predicted correctly.</p>
  </VisualCard>
}
