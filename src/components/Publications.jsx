import { publications } from '../data/publications'
import Authors from './story/Authors'

export default function Publications() {
  return (
    <section id="publications" className="publications">
      <h2 className="section-title">Publications</h2>
      <div className="publications__list">{publications.map(paper => (
        <article className="publication-card" key={paper.id}>
          <h3>{paper.title}</h3>
          <p className="publication-authors"><Authors authors={paper.authors} /></p>
          <p className="detail-summary__meta">{paper.venue}</p>
          <div className="story-badges">
            <span className="story-badge">{paper.role}</span>
            <span className="story-badge story-badge--soft">{paper.status}</span>
          </div>
          <div className="story-links">
            {paper.link && <a className="story-link" href={paper.link} target="_blank" rel="noopener noreferrer">Read paper ↗</a>}
            <a className="story-link" href={`/publications/${paper.id}`}>Read the story →</a>
          </div>
        </article>
      ))}</div>
    </section>
  )
}
