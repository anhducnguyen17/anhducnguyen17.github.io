import { useState } from 'react'
import { motion as Motion } from 'motion/react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'
import { AutoButton, IllustrationNote } from './PublicationPrimitives'

// Gains relative to no comments, from the RIVF 2026 paper (Fig. 4: real +0.081,
// random −0.056, within-label +0.083). They set the meter geometry; the visitor
// sees the finding in words. The post and comments are made up for illustration.
const rounds = [
  {
    tab: 'Own',
    name: 'Its own comments',
    source: 'Written under this post',
    gain: 0.081,
    verdict: 'Helps',
    note: 'With the post’s own comments, the detector does better than with the post alone.',
    comments: [
      { who: 'A', text: 'Is this photo even from this storm? Looks like an older flood.' },
      { who: 'B', text: 'Source? I can’t find this on any news site.' },
    ],
  },
  {
    tab: 'Random',
    name: 'A random post’s comments',
    source: 'Taken from an unrelated post: “Easy 20-minute pasta recipe”',
    gain: -0.056,
    verdict: 'Hurts',
    note: 'Unrelated comments make the detector worse than having no comments at all, so comments do matter.',
    comments: [
      { who: 'C', text: 'Made this tonight, my kids loved it!' },
      { who: 'D', text: 'Can I use rice instead of pasta?' },
    ],
  },
  {
    tab: 'Same type',
    name: 'Comments from another post of the same type',
    source: 'Taken from a different post of the same type: “Old bridge collapses after earthquake”',
    gain: 0.083,
    verdict: 'Just as good',
    note: 'Comments written about a completely different post worked as well as the real ones. The detector wasn’t reading what people said about this post; it recognised the kind of comment section this type of post gets.',
    comments: [
      { who: 'E', text: 'This picture has been going around for years.' },
      { who: 'F', text: 'Looks edited. Does anyone have the original?' },
    ],
  },
]

// Wide scene (720×140) so it isn't cropped on desktop; narrow screens show the middle.
const clouds = [[60, 24, 60, 17], [130, 18, 46, 15], [250, 26, 64, 18], [330, 18, 44, 14], [450, 24, 62, 18], [530, 18, 48, 15], [640, 26, 66, 18], [705, 20, 40, 14]]
const buildings = [[20, 66, 40, 54], [66, 50, 30, 70], [102, 74, 46, 46], [196, 60, 34, 60], [236, 80, 40, 40], [330, 56, 36, 64], [372, 72, 44, 48], [470, 62, 32, 58], [508, 46, 30, 74], [544, 78, 42, 42], [622, 58, 38, 62], [666, 70, 40, 50]]

function StormPicture() {
  return (
    <svg className="swap-picture" viewBox="0 0 720 140" preserveAspectRatio="xMidYMid slice" role="img"
      aria-label="Drawn illustration: dark storm clouds and rain over a flooded street with buildings">
      <defs>
        <linearGradient id="swap-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7d8899" />
          <stop offset="1" stopColor="#b9c2cf" />
        </linearGradient>
        <linearGradient id="swap-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f8fae" />
          <stop offset="1" stopColor="#4d6b8a" />
        </linearGradient>
      </defs>
      <rect width="720" height="140" fill="url(#swap-sky)" />
      <g fill="#5d6778">
        {clouds.map(([cx, cy, rx, ry]) => <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} />)}
      </g>
      <g stroke="#e8edf3" strokeWidth="1.4" strokeLinecap="round" opacity="0.7">
        {Array.from({ length: 58 }, (_, i) => {
          const x = 8 + i * 12.4
          const y = 42 + (i % 3) * 10
          return <line key={i} x1={x} y1={y} x2={x - 5} y2={y + 14} />
        })}
      </g>
      <g fill="#394354">
        {buildings.map(([x, y, w, h]) => <rect key={x} x={x} y={y} width={w} height={h} />)}
      </g>
      <g fill="#c9d3df" opacity="0.55">
        {buildings.flatMap(([x, y, w]) => [0, 1].flatMap(row => [0, 1].map(col => (
          <rect key={`${x}-${row}-${col}`} x={x + 6 + col * (w - 18)} y={y + 8 + row * 14} width="6" height="7" />
        ))))}
      </g>
      <path d="M0 112 Q45 107 90 112 T180 112 T270 112 T360 112 T450 112 T540 112 T630 112 T720 112 V140 H0 Z" fill="url(#swap-water)" />
      <path d="M14 124 h44 M110 129 h56 M220 122 h48 M320 128 h52 M430 123 h46 M530 129 h54 M640 124 h50" stroke="#9fb6cc" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export default function CommentSwap() {
  const playback = useVisualPlayback()
  const [manual, setManual] = useState(null)
  const index = manual ?? (playback.reducedMotion ? 2 : Math.floor(playback.elapsed / 6500) % 3)
  const round = rounds[index]
  const baseline = 48
  const end = baseline + round.gain * 450
  return <VisualCard playback={playback} name="comment-swap" title="Keep the post. Swap the comments."
    description="The same post is shown to the detector three times, each time with a different comment section underneath.">
    <div className="swap-controls" role="group" aria-label="Comment swap experiment rounds">
      {rounds.map((item, i) => <button type="button" className="visual-button" key={item.name} aria-label={`Show ${item.name.toLowerCase()}`} aria-pressed={i === index} onClick={() => setManual(i)}>{`${i + 1}. ${item.tab}`}</button>)}
      {manual !== null && <AutoButton label="Resume automatic comment swapping" onClick={() => { setManual(null); playback.replay() }} />}
    </div>
    <div className="swap-post">
      <span className="visual-label">The post stays the same</span>
      <p className="swap-post__meta">Posted in a news community · 3 h ago</p>
      <strong className="swap-post__headline">Huge storm floods city centre overnight</strong>
      <div className="swap-image"><StormPicture /></div>
      <div className="swap-comments-window"><div className="swap-comments" key={index}>
        <strong>{round.name}</strong>
        <span className="swap-comments__source">{round.source}</span>
        {round.comments.map(comment => <p key={comment.text}><span aria-hidden="true">{comment.who}</span>{comment.text}</p>)}
      </div></div>
    </div>
    <div className="swap-meter" role="img" aria-label={`${round.name}: ${round.verdict.toLowerCase()} compared with reading the post alone. Own and same-type comments help about equally; random comments hurt.`}>
      <p className="swap-meter__title">How much the comments help the detector</p>
      <div className="swap-meter__words"><span>Hurts</span><span>Helps</span></div>
      <div className="swap-meter__track">
        <Motion.div className={`swap-meter__fill ${round.gain < 0 ? 'swap-meter__fill--bad' : ''}`}
          initial={playback.reducedMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }}
          viewport={{ once: true }} transition={{ duration: playback.reducedMotion ? 0 : 0.8 }}
          style={{ left: `${Math.min(baseline, end)}%`, width: `${Math.abs(end - baseline)}%`, transformOrigin: round.gain < 0 ? 'right' : 'left' }} />
        <i className="swap-meter__baseline" style={{ left: `${baseline}%` }} />
        <i className="swap-meter__marker" style={{ left: `${end}%` }} />
      </div>
      <span className="swap-meter__baseline-label" style={{ marginLeft: `${baseline}%` }}>Post alone, no comments</span>
    </div>
    <p className={`swap-verdict ${index === 1 ? 'swap-verdict--bad' : ''}`}><strong>{`Round ${index + 1}: ${round.verdict}`}</strong><span>{round.note}</span></p>
    <IllustrationNote>Illustration: the post, picture and comments are made up. The meter uses the paper’s measured results.</IllustrationNote>
  </VisualCard>
}
