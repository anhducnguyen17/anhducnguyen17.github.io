import { publications } from '../data/publications'
import Authors from '../components/story/Authors'
import StoryBlocks from '../components/story/StoryBlocks'

export default function PublicationsPage({ paperId }) {
  const paper = publications.find(item => item.id === paperId)

  if (!paper) return (
    <div className="detail-page">
      <header className="detail-page__header"><h1>Publications</h1></header>
      <div className="story-directory">
        {publications.map(item => (
          <a className="story-row" key={item.id} href={`/publications/${item.id}`}>
            <div className="story-row__content">
              <h2>{item.title}</h2>
              <p className="detail-summary__meta">{item.venue}</p>
              <div className="story-badges">
                <span className="story-badge">{item.role}</span>
                <span className="story-badge story-badge--soft">{item.status}</span>
              </div>
            </div>
            <span className="story-row__arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </div>
  )

  return (
    <div className="detail-page">
      <a className="story-link story-back" href="/publications">← All publications</a>
      <article>
        <header className="detail-summary">
          <h2>{paper.title}</h2>
          <p className="publication-authors"><Authors authors={paper.authors} /></p>
          <p className="detail-summary__meta">{paper.venue}</p>
          <div className="story-badges">
            <span className="story-badge">{paper.role}</span>
            <span className="story-badge story-badge--soft">{paper.status}</span>
          </div>
          <div className="story-links">
            {paper.link && <a className="story-link" href={paper.link} target="_blank" rel="noopener noreferrer">Read paper ↗</a>}
            {paper.code && <a className="story-link" href={paper.code} target="_blank" rel="noopener noreferrer">View code ↗</a>}
          </div>
        </header>
        <div className="story-card"><StoryBlocks blocks={paper.blocks} /></div>
      </article>
    </div>
  )
}
