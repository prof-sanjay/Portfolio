import FadeIn from './FadeIn'

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Academic Background</span>
          <h2>Education</h2>
          <div className="section-divider" />
        </div>
        <div className="timeline">

          <FadeIn className="timeline-item">
            <div className="timeline-marker" />
            <div className="timeline-body">
              <span className="edu-year">2025 – 2027</span>
              <h3>M.Tech in Computer Science and Engineering</h3>
              <p className="edu-institution">
                <i className="fas fa-university" /> Amrita Vishwa Vidyapeetham
              </p>
              <p className="edu-grade">
                <i className="fas fa-award" /> CGPA: 7.67
              </p>
            </div>
          </FadeIn>

          <FadeIn className="timeline-item">
            <div className="timeline-marker" />
            <div className="timeline-body">
              <span className="edu-year">2021 – 2025</span>
              <h3>B.Tech in Computer Science and Engineering</h3>
              <p className="edu-institution">
                <i className="fas fa-university" /> Nehru College of Engineering and Research Centre
              </p>
              <p className="edu-grade">
                <i className="fas fa-award" /> CGPA: 7.48
              </p>
            </div>
          </FadeIn>

          <FadeIn className="timeline-item">
            <div className="timeline-marker" />
            <div className="timeline-body">
              <span className="edu-year">2019 – 2021</span>
              <h3>Class XII — Higher Secondary</h3>
              <p className="edu-institution">
                <i className="fas fa-school" /> Amrita Vidyalayam, Ottapalam
              </p>
              <p className="edu-grade">
                <i className="fas fa-award" /> Percentage: 85%
              </p>
            </div>
          </FadeIn>

          <FadeIn className="timeline-item">
            <div className="timeline-marker" />
            <div className="timeline-body">
              <span className="edu-year">2018 – 2019</span>
              <h3>Class X — Secondary School</h3>
              <p className="edu-institution">
                <i className="fas fa-school" /> Indian School, Salalah
              </p>
              <p className="edu-grade">
                <i className="fas fa-award" /> Percentage: 80.6%
              </p>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
