import InlineText from './InlineText'
import visuals from '../visuals'
import VisualPlaceholder from '../visuals/VisualPlaceholder'

function StoryBlock({ block }) {
  switch (block.type) {
    case 'hook':
      return <p className="story-hook"><InlineText text={block.text} /></p>
    case 'heading':
      return <h3 className="story-heading"><InlineText text={block.text} /></h3>
    case 'paragraph':
      return <p><InlineText text={block.text} /></p>
    case 'list':
      return <ul className="story-list">{block.items.map((item, index) => (
        <li key={index}><InlineText text={item} /></li>
      ))}</ul>
    case 'visual': {
      const Visual = Object.hasOwn(visuals, block.name) ? visuals[block.name] : VisualPlaceholder
      return <Visual name={block.name} />
    }
    case 'stats':
      return <div className="story-stats">{block.items.map((item, index) => (
        <div className="story-stat" key={index}>
          <p className="story-stat__label"><InlineText text={item.label} /></p>
          <div className="story-stat__values">
            <span><small>Before</small>{item.before}</span>
            <span aria-hidden="true">→</span>
            <span><small>After</small><strong>{item.after}</strong></span>
          </div>
        </div>
      ))}</div>
    case 'image': {
      const image = <img src={block.src} alt={block.alt} loading="lazy" />
      return <figure className={`story-image${block.size === 'narrow' ? ' story-image--narrow' : ''}`}>
        {block.link
          ? <a href={block.link} target="_blank" rel="noopener noreferrer">{image}</a>
          : image}
        {block.caption && <figcaption><InlineText text={block.caption} /></figcaption>}
      </figure>
    }
    case 'video': {
      // Self-hosted clip (`src`), or a YouTube embed limited to start/end seconds
      // (`youtubeId`; only works if the uploader allows embedding).
      const params = new URLSearchParams({ rel: '0', modestbranding: '1' })
      if (block.start) params.set('start', String(block.start))
      if (block.end) params.set('end', String(block.end))
      return <figure className="story-video">
        <div className="story-video__frame">
          {block.src
            ? <video src={block.src} poster={block.poster} controls playsInline preload="metadata" aria-label={block.title} />
            : <iframe src={`https://www.youtube-nocookie.com/embed/${block.youtubeId}?${params}`}
              title={block.title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen />}
        </div>
        {block.caption && <figcaption><InlineText text={block.caption} />
          {block.link && <> <a href={block.link} target="_blank" rel="noopener noreferrer">Watch the full video ↗</a></>}
        </figcaption>}
      </figure>
    }
    case 'callout':
      return <aside className="story-callout"><InlineText text={block.text} /></aside>
    default:
      return null
  }
}

export default function StoryBlocks({ blocks = [] }) {
  return <div className="story-blocks">{blocks.map((block, index) => (
    <StoryBlock block={block} key={index} />
  ))}</div>
}
