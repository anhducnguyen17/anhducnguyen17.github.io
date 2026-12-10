import uniLogo from '../assets/uni-logo.jpg'
import hsgsLogo from '../assets/Logo_thpt_chuyen_khoa_hoc_tu_nhien.png'

function Education() {
    return (
        <section className="fade-in fade-in-delay-2" id="education">
            <h2 className="section-title">Education</h2>
            <div className="timeline-item">
                <div className="timeline-item__icon">
                    <img src={hsgsLogo} alt="HUS High School for Gifted Students logo" className="timeline-logo" />
                </div>
                <div className="timeline-item__content">
                    <div className="timeline-item__header">
                        <span className="timeline-item__org">
                            <a
                                href="https://hsgs.edu.vn/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="timeline-item__org-link"
                            >
                                HUS High School for Gifted Students
                            </a>
                        </span>
                        <span className="timeline-item__date">2021 – 2024</span>
                    </div>
                    <p className="timeline-item__role">Mathematics Specialized Student · Hanoi, Vietnam</p>
                </div>
            </div>
            <div className="timeline-item">
                <div className="timeline-item__icon">
                    <img src={uniLogo} alt="VinUniversity Logo" className="timeline-logo" />
                </div>
                <div className="timeline-item__content">
                    <div className="timeline-item__header">
                        <span className="timeline-item__org">VinUniversity</span>
                        <span className="timeline-item__date">Sep 2024 – Jul 2028</span>
                    </div>
                    <p className="timeline-item__role">Bachelor of Science in Data Science · Hanoi, Vietnam</p>
                    <p className="timeline-item__extra">IELTS: 7.5 &nbsp;|&nbsp; SAT: 1520</p>
                </div>
            </div>
        </section>
    )
}

export default Education
