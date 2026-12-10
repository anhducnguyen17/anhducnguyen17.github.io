import { Fragment, useState } from 'react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'

const examples = [
  { app: 'Zoho', wrong: 'Zoo' },
  { app: 'Notion', wrong: 'Nosừn' },
  { app: 'Google Sheets', wrong: 'Google Sit' },
]

export default function SpeechPipeline() {
  const playback = useVisualPlayback()
  const [manual, setManual] = useState(null)
  const step = Math.floor(playback.elapsed / 3600) % (examples.length * 2)
  const index = manual?.index ?? Math.floor(step / 2)
  const after = manual?.after ?? (playback.reducedMotion || step % 2 === 1)
  const example = examples[index]
  const select = value => setManual({ index, after: value })
  const stations = [
    <Fragment key="voice">
      <span className="speech-station__label">Voice</span>
      <span className="speech-mic" aria-hidden="true">🎙</span>
      <span className="speech-wave" aria-hidden="true">{[8, 18, 28, 15, 24, 12, 20].map((height, i) => (
        <i key={i} style={{ height, animationDelay: `${i * -0.12}s` }} />
      ))}</span>
      <strong>“{example.app}”</strong>
      <small>You say the app name</small>
    </Fragment>,
    <Fragment key="model">
      <span className="speech-station__label">Speech-to-text model</span>
      <span className="speech-symbol" aria-hidden="true">Aa</span>
      <strong>Listen → write</strong>
      <small>{after ? 'After fine-tuning' : 'Before fine-tuning'}</small>
    </Fragment>,
    <Fragment key="text">
      <span className="speech-station__label">Text output</span>
      <span className={after ? 'visual-result visual-result--good' : 'visual-result visual-result--bad'}>
        <span aria-hidden="true">{after ? '✓' : '✗'}</span> “{after ? example.app : example.wrong}”
      </span>
      <small>{after ? 'Name recognised' : 'Wrong app name'}</small>
    </Fragment>,
    <Fragment key="agent">
      <span className="speech-station__label">AI agent</span>
      <span className="speech-symbol" aria-hidden="true">{after ? '✓' : '?'}</span>
      <strong>{after ? 'Found the app' : 'Which app?'}</strong>
      <small>{after ? 'Can choose a tool' : 'Cannot choose a tool'}</small>
    </Fragment>,
    <Fragment key="tool">
      <span className="speech-station__label">App tool</span>
      <span className="speech-symbol" aria-hidden="true">▤</span>
      <strong>{example.app}</strong>
      <small>{after ? 'Ready to use ✓' : 'Waiting for a match'}</small>
    </Fragment>,
  ]

  return (
    <VisualCard playback={playback} name="speech" title="The right word unlocks the right app"
      description="Follow a spoken app name from your voice to the tool the AI chooses."
      status={manual ? 'Manual view · choose a stage or another example' : undefined}>
      <div className="visual-toolbar">
        <div className="visual-segment" role="group" aria-label="Speech model training stage">
          <button type="button" aria-label="Show before fine-tuning" aria-pressed={!after} onClick={() => select(false)}>Before</button>
          <button type="button" aria-label="Show after fine-tuning" aria-pressed={after} onClick={() => select(true)}>After</button>
        </div>
        {manual && <button type="button" className="visual-button" aria-label="Resume automatic speech examples" onClick={() => { setManual(null); playback.replay() }}>Auto-play ↻</button>}
      </div>
      <div className={`speech-pipeline ${after ? 'speech-pipeline--after' : ''}`}>
        {stations.map((station, i) => <Fragment key={i}>
          {i > 0 && <span className="speech-connector" aria-hidden="true" style={{ '--connector-delay': `${(i - 1) * 0.55}s` }}>
            <span className="speech-connector__arrow">→</span><i />
          </span>}
          <div className={`speech-station ${after && i >= 3 ? 'speech-station--active' : ''} ${!after && i === 4 ? 'speech-station--waiting' : ''}`}>{station}</div>
        </Fragment>)}
      </div>
      <p className="visual-explanation">{after
        ? `✓ Fine-tuning teaches the model to hear “${example.app}”, so the agent can open it.`
        : `✗ “${example.wrong}” is not “${example.app}”. The agent gets stuck before it can act.`}</p>
      <div className="visual-example-nav">
        <button type="button" className="visual-button" aria-label="Previous spoken app example" onClick={() => setManual({ index: (index + examples.length - 1) % examples.length, after })}>← Previous</button>
        <span>App {index + 1} / {examples.length}</span>
        <button type="button" className="visual-button" aria-label="Next spoken app example" onClick={() => setManual({ index: (index + 1) % examples.length, after })}>Next →</button>
      </div>
    </VisualCard>
  )
}
