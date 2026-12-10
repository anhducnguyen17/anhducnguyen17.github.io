import ceiLogo from '../assets/CEI.jpg'
import cmitLogo from '../assets/CMIT.jpg'
import protonxLogo from '../assets/protonx.jpg'

const researchExperiences = [
    {
        org: 'Center for Environmental Intelligence (CEI) – VinUniversity',
        role: 'Research Assistant',
        location: 'Hanoi, Vietnam',
        date: 'Feb 2025 – Present',
        logo: ceiLogo,
        logoAlt: 'Center for Environmental Intelligence logo',
        details: [
            {
                text: 'Researching a new way to help AI predict how air moves through a room in seconds instead of slow simulations, while staying accurate on room layouts it has never seen.',
            },
            {
                text: 'Building a team of AI agents that designs air-conditioning layouts, checks each design with airflow predictions, and improves it step by step. An early version was accepted at ',
                linkText: 'HORIZONS 2026: Optimization for Sustainability',
                link: 'https://horizons2026.vinuni.edu.vn',
                suffix: '.',
            },
        ],
        link: 'https://github.com/AnhDuc174/GINOT-Navier-Stokes',
    },
    {
        org: 'Center for Materials Information and Technology (CMIT) – VinUniversity',
        role: 'Research Assistant',
        location: 'Hanoi, Vietnam',
        date: 'Dec 2025 – May 2026',
        logo: cmitLogo,
        logoAlt: 'Center for Materials Information and Technology logo',
        details: [
            {
                text: 'Showed that small language models can predict how a materials experiment will turn out as well as traditional machine-learning methods, learning straight from plain-text descriptions of each experiment.',
            },
        ],
        link: 'https://github.com/AnhDuc174/Zif8-Membrane-Quality-Prediction',
    },
]

const workExperiences = [
    {
        id: 'protonx',
        org: 'ProtonX',
        role: 'AI Engineer Intern (Model Training)',
        location: '',
        date: 'Aug 2026 – Present',
        logo: protonxLogo,
        logoAlt: 'ProtonX logo',
        details: [
            {
                text: 'Taught a Vietnamese speech-recognition model to understand English app names like Notion and Google Sheets, so people can give voice commands to the company’s AI agent.',
            },
            {
                text: 'Led the fine-tuning of ',
                linkText: 'ProtonX Text Correction v1.4',
                link: 'https://huggingface.co/protonx-models/protonx-tc-v1.4',
                suffix: ', a lightweight, publicly released model that fixes Vietnamese typos and errors faster than its larger predecessor.',
            },
            {
                text: 'Working with the team on AI that understands documents: finding each part of a page and working out the order to read it in.',
            },
        ],
        link: 'https://www.linkedin.com/company/protonx/',
    },
]

function ExperienceItem({ experience }) {
    return (
        <div className="timeline-item">
            <div className="timeline-item__icon">
                <img src={experience.logo} alt={experience.logoAlt} className="timeline-logo" />
            </div>
            <div className="timeline-item__content">
                <div className="timeline-item__header">
                    <span className="timeline-item__org">
                        <a
                            href={experience.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="timeline-item__org-link"
                        >
                            {experience.org}
                        </a>
                    </span>
                    <span className="timeline-item__date">{experience.date}</span>
                </div>
                <p className="timeline-item__role">
                    {experience.role}{experience.location && ` · ${experience.location}`}
                </p>
                <ul className="timeline-item__details">
                    {experience.details.map((detail, index) => (
                        <li key={index}>
                            {detail.text}
                            {detail.link && (
                                <a
                                    href={detail.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="timeline-item__detail-link"
                                >
                                    {detail.linkText}
                                </a>
                            )}
                            {detail.suffix}
                        </li>
                    ))}
                </ul>
                {experience.id && (
                    <a className="story-link timeline-story-link" href={`/work-experience/${experience.id}`}>
                        Read the full story →
                    </a>
                )}
            </div>
        </div>
    )
}

function Experience() {
    return (
        <>
            <section className="fade-in fade-in-delay-1" id="experience">
                <h2 className="section-title">Research Experience</h2>
                {researchExperiences.map((experience) => (
                    <ExperienceItem experience={experience} key={experience.org} />
                ))}
            </section>

            <section className="fade-in fade-in-delay-1" id="work-experience">
                <h2 className="section-title">Work Experience</h2>
                {workExperiences.map((experience) => (
                    <ExperienceItem experience={experience} key={experience.org} />
                ))}
            </section>
        </>
    )
}

export default Experience
