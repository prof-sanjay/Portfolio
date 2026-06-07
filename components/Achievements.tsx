import FadeIn from './FadeIn'

export default function Achievements() {
  return (
    <section className="section achievements-section" id="achievements">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Recognition &amp; Learning</span>
          <h2>Achievements &amp; Certifications</h2>
          <div className="section-divider" />
        </div>
        <div className="achievements-grid">

          <FadeIn className="achievement-card">
            <div className="ach-icon cert">
              <i className="fas fa-certificate" />
            </div>
            <div className="ach-info">
              <h3>Python Data Structures &amp; Algorithms</h3>
              <p>Udemy Certification — Comprehensive course covering fundamental and advanced DSA concepts in Python.</p>
            </div>
          </FadeIn>

          <FadeIn className="achievement-card">
            <div className="ach-icon cert">
              <i className="fas fa-certificate" />
            </div>
            <div className="ach-info">
              <h3>Introduction to Software Engineering</h3>
              <p>Professional certification covering software development lifecycle, design principles, and best practices.</p>
            </div>
          </FadeIn>

          <FadeIn className="achievement-card">
            <div className="ach-icon trophy">
              <i className="fas fa-trophy" />
            </div>
            <div className="ach-info">
              <h3>First Prize — Bugbuster Competition</h3>
              <p>Organized by IEEE NCERC — Won first place in a competitive debugging challenge, demonstrating strong problem-solving skills.</p>
            </div>
          </FadeIn>

          <FadeIn className="achievement-card">
            <div className="ach-icon activity">
              <i className="fas fa-music" />
            </div>
            <div className="ach-info">
              <h3>Interschool Rockband Competition</h3>
              <p>Participated in the Interschool Rockband Competition in Muscat, Oman (2018), showcasing teamwork and creative expression.</p>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
