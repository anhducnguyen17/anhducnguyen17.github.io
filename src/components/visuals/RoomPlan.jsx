import { motion as Motion } from 'motion/react'
import { nearestPoint, nearestWall } from './roomGeometry'

export default function RoomPlan({ layout, reducedMotion, airflow = false, point, local = false }) {
  const transition = { duration: reducedMotion ? 0 : 1.1, ease: 'easeInOut' }
  const connections = point && local ? [
    { kind: 'supply', label: 'Nearest air in', end: nearestPoint(point, layout.supply) },
    { kind: 'return', label: 'Nearest air out', end: nearestPoint(point, layout.returns) },
    { kind: 'wall', label: 'Nearest wall', end: nearestWall(point) },
  ] : []
  return <>
    <div className="publication-legend room-legend"><span><i className="publication-swatch publication-swatch--supply" />Supply · air in</span><span><i className="publication-swatch publication-swatch--return" />Return · air out</span></div>
    <svg className="room-plan" viewBox="0 0 312 226" role="img" aria-label={airflow ? 'Illustrative ceiling plan: three blue supply vents send air toward three orange return vents.' : local ? 'A point connects to its nearest supply vent, return vent and wall separately.' : 'A point sees only the faint outline of the whole room.'}>
      <rect className="room-boundary" x="22" y="24" width="268" height="178" rx="8" />
      {point && !local && <rect className="room-outline-glow" x="26" y="28" width="260" height="170" rx="8" />}
      {airflow && layout.supply.map(([x, y], index) => {
        const [rx, ry] = layout.returns[index]
        const path = `M ${x} ${y} C ${x + 45} ${y + 28}, ${rx - 45} ${ry - 28}, ${rx} ${ry}`
        return <g key={index}>
          <Motion.path className="room-flow-guide" initial={false} animate={{ d: path }} transition={transition} />
          <Motion.path className="room-flow-streak" initial={false} animate={{ d: path }} transition={transition} style={{ animationDelay: `${index * -0.6}s` }} />
        </g>
      })}
      {connections.map(({ kind, label, end }) => <g key={kind}>
        <line className={`room-connection room-connection--${kind}`} x1={point[0]} y1={point[1]} x2={end[0]} y2={end[1]} />
        <circle className={`room-end room-connection--${kind}`} cx={end[0]} cy={end[1]} r="3" />
        <title>{label}</title>
      </g>)}
      {[['supply', layout.supply], ['return', layout.returns]].map(([kind, vents]) => vents.map(([x, y], index) =>
        <Motion.rect key={`${kind}-${index}`} className={`room-vent room-vent--${kind}`} initial={false}
          animate={{ x: x - 9, y: y - 6 }} transition={transition} width="18" height="12" rx="3" />))}
      {point && <><circle className="room-query-halo" cx={point[0]} cy={point[1]} r="11" /><circle className="room-query" cx={point[0]} cy={point[1]} r="5" /></>}
    </svg>
    {point && <div className="room-point-key"><span><i className="room-point-dot" />A point in the room</span>
      {local ? <div className="room-nearest-labels"><span className="room-label--supply">Blue line: nearest supply</span><span className="room-label--return">Orange line: nearest return</span><span>Grey line: nearest wall</span></div>
        : <p>Big picture only</p>}
    </div>}
  </>
}
