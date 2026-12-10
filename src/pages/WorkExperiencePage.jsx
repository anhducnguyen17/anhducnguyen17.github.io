import { workExperiences } from '../data/workExperience'
import StoryBlocks from '../components/story/StoryBlocks'

export default function WorkExperiencePage({ companyId }) {
  const company = workExperiences.find(item => item.id === companyId)

  if (!company) return (
    <div className="detail-page">
      <header className="detail-page__header"><h1>Work Experience</h1></header>
      <div className="story-directory">
        {workExperiences.map(item => (
          <a className="story-row" key={item.id} href={`/work-experience/${item.id}`}>
            <img className="story-row__logo" src={item.logo} alt="" />
            <div className="story-row__content">
              <h2>{item.name}</h2>
              <p className="detail-summary__role">{item.role}</p>
              <p className="detail-summary__meta">{item.date}</p>
              <p className="story-row__summary">{item.summary}</p>
            </div>
            <span className="story-row__arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </div>
  )

  return (
    <div className="detail-page">
      <a className="story-link story-back" href="/work-experience">← All companies</a>
      <div>
        <header className="detail-summary">
          <h2>{company.name}</h2>
          <p className="detail-summary__role">{company.role}</p>
          <p className="detail-summary__meta">{company.date}</p>
          <p>{company.summary}</p>
          {company.link && <a className="story-link" href={company.link} target="_blank" rel="noopener noreferrer">Visit company ↗</a>}
        </header>
        {company.stories.map(story => (
          <section className="story-card" key={story.id}>
            <div className="story-card__header">
              <h2>{story.title}</h2>
              {story.badge && <span className="story-badge">{story.badge}</span>}
            </div>
            <StoryBlocks blocks={story.blocks} />
          </section>
        ))}
      </div>
    </div>
  )
}
