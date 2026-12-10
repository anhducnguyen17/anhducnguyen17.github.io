import { FiGlobe, FiImage } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'
import imgNaruto from '../assets/Naruto-battle.jpg'
import imgIndoor from '../assets/IAQ-prediction.jpg'
import imgNfl from '../assets/nfl-prediction.jpg'
import imgMed from '../assets/MyMedQL.jpg'
import imgOncoPredict from '../assets/OncoPredict.jpg'

const projects = [
    {
        title: 'Ninja Battle – Naruto Game (Team Project)',
        year: '2025',
        description:
            'A two-player game where you battle by making Naruto-style hand signs at your webcam. An AI model recognises 13 different signs in real time, so every move lands instantly.',
        tags: ['YOLOv11', 'Computer Vision', 'Python', 'Hand Tracking'],
        image: imgNaruto, // TODO: Add screenshot path
        website: '', // TODO: Add website link
        source: 'https://github.com/VinTelligence-DSAI/Track-CV---Naruto-Handsign-Challenge', // TODO: Add GitHub link
    },
    {
        title: 'Smart-IndoorCARE',
        year: '2025',
        description:
            'A live dashboard for indoor air quality. It tracks fine dust (PM2.5) from sensors, forecasts where it is heading, and gives automatic health advice when the air gets worse.',
        tags: ['LightGBM', 'Dashboard', 'PM2.5', 'AI Assistant'],
        image: imgIndoor, // TODO: Add screenshot path
        website: '', // TODO: Add website link
        source: 'https://github.com/Mancupfire/DataScience_Programming', // TODO: Add GitHub link
    },
    {
        title: 'NFL Prediction',
        year: '2026',
        description:
            'Predicts where NFL players will run after the quarterback throws the ball, learning from millions of player-tracking positions. Finished in the top 24% of the NFL Big Data Bowl 2026.',
        tags: ['Transformer', 'GNN', 'Sports Analytics', 'Python'],
        image: imgNfl, // TODO: Add screenshot path
        website: '', // TODO: Add website link
        source: 'https://github.com/AnhDuc174/NFL-Prediction', // TODO: Add GitHub link
    },
    {
        title: 'OncoPredictAI: A Dual Stage Cancer Analysis',
        year: '',
        description:
            'A two-stage AI system for cancer analysis covering 11 tumour types. Its second stage estimates the survival outlook of breast-cancer patients.',
        tags: ['Machine Learning', 'Cancer Prognosis', 'Survival Analysis', 'Python'],
        image: imgOncoPredict,
        website: '',
        source: '',
    },
    {
        title: 'MyMedQL (Team Project)',
        year: '2025',
        description:
            'A patient-monitoring system for intensive care. It streams patients’ vital signs, spots anything unusual as it happens, and alerts hospital staff through a web dashboard.',
        tags: [
            'FastAPI',
            'SQLAlchemy',
            'WebSocket',
            'Next.js 14',
            'Tailwind CSS',
            'SVG Graphics'
        ],
        image: imgMed, // TODO: Add screenshot path
        website: '', // TODO: Add website link
        source: 'https://github.com/caophamminhdang/MyMedQL', // TODO: Add GitHub link
    },
]

function Projects() {
    return (
        <section className="fade-in fade-in-delay-4" id="projects">
            <div className="projects__header">
                <span className="projects__badge">My Projects</span>
                <h2 className="projects__heading">Check out my latest works</h2>
                <p className="projects__subheading">
                    I build AI-powered applications and data-driven solutions. Here are a few of my favorites.
                </p>
            </div>

            <div className="projects__grid">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <div className="project-card__image">
                            {project.image ? (
                                <img src={project.image} alt={project.title} />
                            ) : (
                                <div className="project-card__image-placeholder">
                                    <FiImage />
                                    <span>Screenshot coming soon</span>
                                </div>
                            )}
                        </div>
                        <div className="project-card__body">
                            <h3 className="project-card__title">{project.title}</h3>
                            {project.year && <p className="project-card__year">{project.year}</p>}
                            <p className="project-card__desc">{project.description}</p>
                            <div className="project-card__tags">
                                {project.tags.map((tag) => (
                                    <span className="project-card__tag" key={tag}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="project-card__links">
                                {project.website && (
                                    <a
                                        href={project.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-card__link project-card__link--primary"
                                    >
                                        <FiGlobe /> Website
                                    </a>
                                )}
                                {project.source && (
                                    <a
                                        href={project.source}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-card__link project-card__link--secondary"
                                    >
                                        <FaGithub /> Source
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects
