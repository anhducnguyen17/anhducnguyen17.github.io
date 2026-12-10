import { useState } from 'react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { correctionExamples } from './correctionExamples'
import wordDiff from './wordDiff'

export default function TextCorrection() {
  const playback = useVisualPlayback()
  const [manual, setManual] = useState(null)
  const step = Math.floor(playback.elapsed / 5200) % (correctionExamples.length * 2)
  const index = manual?.index ?? Math.floor(step / 2)
  const newer = manual?.newer ?? (playback.reducedMotion || step % 2 === 1)
  const example = correctionExamples[index]
  const output = newer ? example.correct : example.older
  const words = wordDiff(output, newer ? example.input : example.correct)
  return (
    <VisualCard playback={playback} name="correction" title="From messy typing to clear Vietnamese"
      description="Compare how the two models fix the very same sentence."
      status={manual ? 'Manual view · choose a model or another example' : undefined}>
      <div className="visual-segment correction-toggle" role="group" aria-label="Text correction model version">
        <button type="button" aria-label="Show v1.3.1 older model with 226 million parameters" aria-pressed={!newer} onClick={() => setManual({ index, newer: false })}>v1.3.1 <small>(older, 226M)</small></button>
        <button type="button" aria-label="Show v1.4 my model with 62.5 million parameters" aria-pressed={newer} onClick={() => setManual({ index, newer: true })}>v1.4 <small>(mine, 62.5M)</small></button>
      </div>
      <div className="correction-example-heading"><span className="visual-chip">{example.type}</span><span>Example {index + 1} / {correctionExamples.length}</span></div>
      <div className="correction-pipeline">
        <div className="correction-textbox">
          <span className="visual-label">Messy input</span>
          <p lang="vi">{example.input}</p>
        </div>
        <div className="correction-model">
          <span className="correction-model__arrow" aria-hidden="true">→</span>
          <div><span className="visual-label">Correction model</span><strong>{newer ? 'v1.4' : 'v1.3.1'}</strong><small>Read & repair</small></div>
          <span className="correction-model__arrow" aria-hidden="true">→</span>
        </div>
        <div className={`correction-textbox correction-textbox--${newer ? 'good' : 'bad'}`}>
          <span className="visual-label">Output <span aria-hidden="true">{newer ? '✓' : '✗'}</span></span>
          <p className={`correction-output ${manual ? 'correction-output--static' : ''}`} lang="vi" key={`${index}-${newer}`}>
            {words.map(({ word, changed }, i) => <span key={i}>
              <span className={`correction-word ${changed ? newer ? 'correction-word--good' : 'correction-word--bad' : ''}`}
                style={{ '--word-delay': `${i * 65}ms` }}>{word}</span>{i < words.length - 1 ? ' ' : ''}
            </span>)}
          </p>
        </div>
      </div>
      <p className="correction-gloss"><span>Meaning in English</span>{example.gloss}</p>
      <p className="visual-diff-key"><span className={`visual-key-dot visual-key-dot--${newer ? 'good' : 'bad'}`} />{newer ? 'Green = words repaired from the input' : 'Red = words still wrong compared with the correct sentence'}</p>
      <div className="visual-example-nav">
        <button type="button" className="visual-button" aria-label="Previous text correction example" onClick={() => setManual({ index: (index + correctionExamples.length - 1) % correctionExamples.length, newer })}>← Previous</button>
        <button type="button" className="visual-button" aria-label="Resume automatic text correction examples" onClick={() => { setManual(null); playback.replay() }}>Auto-play ↻</button>
        <button type="button" className="visual-button" aria-label="Next text correction example" onClick={() => setManual({ index: (index + 1) % correctionExamples.length, newer })}>Next →</button>
      </div>
    </VisualCard>
  )
}
