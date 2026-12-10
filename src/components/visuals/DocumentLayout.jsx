import { Fragment, useId } from 'react'
import { motion as Motion } from 'motion/react'
import VisualCard from './VisualCard'
import useVisualPlayback from './useVisualPlayback'

const types = [
  ['Header', 'header'], ['Title', 'title'], ['Author', 'author'],
  ['Abstract', 'abstract'], ['Section heading', 'section'],
  ['Paragraph', 'paragraph'], ['Footer', 'footer'],
]

// Array order is the order in which boxes are discovered (top to bottom).
// Reading order is separate: complete the left column before the right one.
const regions = [
  { type: 'header', label: 'Header', x: 8, y: 5, w: 84, h: 4, lines: 1 },
  { type: 'title', label: 'Title', x: 8, y: 13, w: 84, h: 7, lines: 2, order: 1 },
  { type: 'author', label: 'Author', x: 12, y: 25, w: 34, h: 5, lines: 1, order: 2 },
  { type: 'author', label: 'Author', x: 54, y: 25, w: 34, h: 5, lines: 1, order: 3 },
  { type: 'abstract', label: 'Abstract', x: 8, y: 35, w: 84, h: 11, lines: 4, order: 4 },
  { type: 'section', label: 'Section heading', x: 8, y: 52, w: 38, h: 4, lines: 1, order: 5 },
  { type: 'section', label: 'Section heading', x: 54, y: 52, w: 38, h: 4, lines: 1, order: 9 },
  { type: 'paragraph', label: 'Paragraph', x: 8, y: 60, w: 38, h: 8, lines: 3, order: 6 },
  { type: 'paragraph', label: 'Paragraph', x: 54, y: 60, w: 38, h: 8, lines: 3, order: 10 },
  { type: 'paragraph', label: 'Paragraph', x: 8, y: 72, w: 38, h: 7, lines: 3, order: 7 },
  { type: 'paragraph', label: 'Paragraph', x: 54, y: 72, w: 38, h: 7, lines: 3, order: 11 },
  { type: 'paragraph', label: 'Paragraph', x: 8, y: 83, w: 38, h: 7, lines: 3, order: 8 },
  { type: 'paragraph', label: 'Paragraph', x: 54, y: 83, w: 38, h: 7, lines: 3, order: 12 },
  { type: 'footer', label: 'Footer', x: 8, y: 95, w: 84, h: 3, lines: 1 },
]

// Badge centres use the same percentage coordinates as the regions. Curves
// leave to the left or vertically, keeping clear of the label chips on the right.
const readingPaths = [
  'M 8 13 C 3 13 4 22 8 23 Q 12 23 12 25',
  'M 12 25 C 12 22 12 21.5 16 21.5 L 50 21.5 Q 54 21.5 54 25',
  'M 54 25 C 54 29 51 31.5 47 31.5 L 12 31.5 Q 8 31.5 8 35',
  'M 8 35 C 3 35 4 39 4 42 L 4 48 Q 4 52 8 52',
  'M 8 52 C 3 52 3 60 8 60',
  'M 8 60 C 3 60 3 72 8 72',
  'M 8 72 C 3 72 3 83 8 83',
  // 8 → 9: a separate dashed curve runs below the columns, then up the gutter.
  'M 8 83 C 3 83 4 89 4 90 Q 4 91.5 8 91.5 L 46 91.5 Q 50 91.5 50 88 L 50 55 Q 50 52 54 52',
  'M 54 52 C 51 52 51 60 54 60',
  'M 54 60 C 51 60 51 72 54 72',
  'M 54 72 C 51 72 51 83 54 83',
]
const captions = ['1. The page', '2. Find each part', '3. Work out the reading order']
const phaseStarts = [0, 2500, 7200]
const loopDuration = 15600
const fadeStart = 14400
const ease = [0.22, 1, 0.36, 1]

export default function DocumentLayout() {
  const playback = useVisualPlayback()
  const jumpMaskId = useId()
  const time = playback.reducedMotion ? 14000 : playback.elapsed % loopDuration
  const phase = time < phaseStarts[1] ? 0 : time < phaseStarts[2] ? 1 : 2
  const fading = time >= fadeStart
  const pageVisible = playback.reducedMotion || playback.elapsed > 0
  const pathProgress = index => Math.min(Math.max((time - phaseStarts[2] - index * 350) / 350, 0), 1)
  const tween = duration => ({ duration: playback.reducedMotion ? 0 : duration, ease })
  return (
    <VisualCard playback={playback} name="document" title="How AI makes sense of a page"
      description="First find the parts. Then connect them in the order a person would read.">
      <div className="document-phases" aria-label="Page analysis stages">
        {captions.map((caption, index) => <button key={caption} type="button"
          className={phase === index ? 'document-phases__current' : ''}
          aria-label={`Jump to phase ${caption}`} aria-pressed={phase === index}
          onClick={() => playback.seek(phaseStarts[index])}>{caption}</button>)}
      </div>
      <Motion.div className="document-paper" data-phase={phase}
        initial={false}
        animate={{ opacity: pageVisible ? 1 : 0, y: pageVisible ? 0 : 8 }} transition={tween(0.7)}
        role="img" aria-label={`Two-column research paper. ${captions[phase]}. ${phase === 2 ? 'Reading order: title 1, authors 2 and 3, abstract 4, left column 5 to 8, right column 9 to 12. Header and footer are not numbered.' : phase === 1 ? 'Coloured boxes identify the header, title, two authors, abstract, section headings, paragraphs and footer.' : 'Grey lines represent the text before analysis.'}`}>
        <Motion.svg className="document-reading-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"
          initial={false} animate={{ opacity: fading || phase < 2 ? 0 : 1 }} transition={tween(0.9)}>
          <defs>
            <mask id={jumpMaskId} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
              <Motion.path className="document-reading-path__reveal" d={readingPaths[7]}
                initial={false} animate={{ pathLength: pathProgress(7) }}
                transition={{ duration: playback.reducedMotion ? 0 : 0.08, ease: 'linear' }} />
            </mask>
          </defs>
          {readingPaths.map((path, index) => index === 7
            ? <path key={index} d={path} strokeDasharray="4 4" mask={`url(#${jumpMaskId})`} opacity={pathProgress(index) > 0 ? 1 : 0} />
            : <Motion.path key={index} d={path} initial={false}
              animate={{ pathLength: pathProgress(index), opacity: pathProgress(index) > 0 ? 1 : 0 }}
              transition={{ duration: playback.reducedMotion ? 0 : 0.08, ease: 'linear' }} />)}
        </Motion.svg>
        {regions.map((region, index) => {
          const found = time >= phaseStarts[1] + index * 300 && !fading
          const numbered = time >= phaseStarts[2] + (region.order - 1) * 350
          return (
          <Fragment key={index}>
            <div className={`document-region document-region--${region.type}`}
              style={{ left: `${region.x}%`, top: `${region.y}%`, width: `${region.w}%`, height: `${region.h}%` }}>
              <div className="document-skeleton" aria-hidden="true">{Array.from({ length: region.lines }, (_, line) => <i key={line} style={{ width: `${line === region.lines - 1 ? 66 : 94}%` }} />)}</div>
              <Motion.div className="document-region__box" initial={false}
                animate={{ opacity: found ? 1 : 0, scale: found || fading ? 1 : 0.97 }}
                transition={tween(fading ? 0.9 : 0.5)} />
            </div>
            <Motion.div className={`document-annotation document-region--${region.type}`}
              style={{ left: `${region.x}%`, top: `${region.y}%` }}
              initial={false} animate={{ opacity: fading || phase === 0 ? 0 : 1 }} transition={tween(0.9)}>
              <Motion.span className="document-region__label" initial={false}
                animate={{ opacity: found ? 1 : 0, x: found || fading ? 0 : -6 }}
                transition={tween(fading ? 0.9 : 0.45)}>{region.label}</Motion.span>
              {region.order && <Motion.span className="document-order" initial={false}
                animate={{ opacity: numbered ? 1 : 0, scale: numbered ? 1 : 0.5 }}
                transition={playback.reducedMotion ? { duration: 0 } : numbered
                  ? { type: 'spring', stiffness: 260, damping: 19 } : tween(0.2)}>{region.order}</Motion.span>}
            </Motion.div>
          </Fragment>
        )})}
      </Motion.div>
      <div className="document-legend" aria-label="Document part colours">{types.map(([label, type]) => <span className={`document-legend__item document-region--${type}`} key={type}><i />{label}</span>)}</div>
      <p className="visual-explanation">Read down the left column, then start at the top of the right. Header and footer are found, but left out of the reading order.</p>
    </VisualCard>
  )
}
