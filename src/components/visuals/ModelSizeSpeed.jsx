import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'

export default function ModelSizeSpeed() {
  const playback = useVisualPlayback({ duration: 4800 })
  const time = playback.reducedMotion ? 4800 : playback.elapsed
  const finished = time >= 1000
  return (
    <VisualCard playback={playback} name="size" title="Less to carry. Faster to finish."
      description="A smaller model can do the same text-cleaning job with much less waiting."
      status={time >= 4800 && !playback.reducedMotion ? 'Race complete · replay to compare again' : undefined}>
      <div className="model-sizes">
        <div className="model-size"><div className="model-size__square model-size__square--older"><span aria-hidden="true">226M</span></div><strong>v1.3.1</strong><span>226M parameters</span></div>
        <div className="model-size"><div className="model-size__square model-size__square--newer"><span aria-hidden="true">62.5M</span></div><strong>v1.4 · mine</strong><span>62.5M parameters</span></div>
      </div>
      <p className="visual-explanation">The square areas show model size: v1.4 is about ¼ as large. Parameters are the model’s learned settings.</p>
      <div className="model-race" role="img" aria-label={`Illustrative throughput race. v1.3.1: ${Math.round(Math.min(time / 4800, 1) * 100)} percent. v1.4: ${Math.round(Math.min(time / 1000, 1) * 100)} percent. v1.4 finishes 4.8 times faster.`}>
        <div className="model-race__heading"><span>Same batch of text · same start</span><span className={`model-race__badge ${finished ? 'model-race__badge--visible' : ''}`}>{finished ? '4.8× faster' : 'Ready to race'}</span></div>
        {[{ name: 'v1.3.1', duration: 4800, label: '~4.8 s', kind: 'older' }, { name: 'v1.4', duration: 1000, label: '~1 s', kind: 'newer' }].map(model => (
          <div className="model-race__row" key={model.name}>
            <span>{model.name}</span>
            <div className="model-race__track"><div className={`model-race__fill model-race__fill--${model.kind}`} style={{ transform: `scaleX(${Math.min(time / model.duration, 1)})` }} /></div>
            <span>{time >= model.duration ? '✓ ' : ''}{model.label}</span>
          </div>
        ))}
      </div>
      <div className="model-race__footer"><p>Throughput on the same GPU, from the model card.<br />Illustrative timing; the speed ratio is 4.8×.</p><button type="button" className="visual-button" aria-label="Replay model speed comparison" onClick={playback.replay} disabled={Boolean(playback.reducedMotion)}>Replay ↻</button></div>
    </VisualCard>
  )
}
