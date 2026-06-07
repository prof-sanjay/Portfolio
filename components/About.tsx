import FadeIn from './FadeIn'

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get to Know Me</span>
          <h2>About Me</h2>
          <div className="section-divider" />
        </div>
        <div className="about-grid">
          <FadeIn className="about-text">
            <div className="about-image-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/profile.png" alt="Sanjay Muraleedharan" className="about-photo-img" />
            </div>
            <p>
              I am an aspiring software engineer currently pursuing my{' '}
              <strong>M.Tech in Computer Science and Engineering</strong> at Amrita Vishwa
              Vidyapeetham. With a strong foundation in machine learning and multiple programming
              languages, I strive to build innovative solutions that bridge the gap between data
              and real-world applications.
            </p>
            <p>
              My work spans AI-powered Agents, prediction systems, journal platforms, and expense
              management tools. I thrive in collaborative environments and am constantly seeking to
              grow in the ever-evolving technology landscape.
            </p>
            <div className="trait-list">
              <span className="trait"><i className="fas fa-bolt" /> Quick Learner</span>
              <span className="trait"><i className="fas fa-clock" /> Punctual</span>
              <span className="trait"><i className="fas fa-fire-flame-curved" /> Hardworking</span>
            </div>
          </FadeIn>
          <FadeIn className="about-interests">
            <h3>Areas of Interest</h3>
            <div className="interest-cards">
              <div className="interest-card">
                <span className="interest-icon"><i className="fas fa-chart-bar" /></span>
                <span>Data Science</span>
              </div>
              <div className="interest-card">
                <span className="interest-icon"><i className="fas fa-brain" /></span>
                <span>Artificial Intelligence / ML</span>
              </div>
              <div className="interest-card">
                <span className="interest-icon"><i className="fas fa-layer-group" /></span>
                <span>Full Stack Development</span>
              </div>
              <div className="interest-card">
                <span className="interest-icon"><i className="fas fa-guitar" /></span>
                <span>Music &amp; Guitar</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
