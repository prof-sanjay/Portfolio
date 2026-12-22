export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg-glow" />
      <div className="hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 className="hero-name">Sanjay Muraleedharan</h1>
          <h2 className="hero-role">Software Engineer | AI Enthusiast</h2>
          <p className="hero-intro">
            Aspiring software engineer with a solid foundation in machine learning, web
            development, and AI-powered applications. Passionate about building intelligent,
            data-driven solutions that make a real-world impact.
          </p>
          <div className="hero-actions">
            <a href="/resume.pdf" download className="btn btn-primary">
              <i className="fas fa-download" /> Download Resume
            </a>
            <a href="#contact" className="btn btn-outline">
              <i className="fas fa-paper-plane" /> Contact Me
            </a>
          </div>
          <div className="hero-social">
            <a href="mailto:sanjayinmarch11@gmail.com" title="Email" aria-label="Email">
              <i className="fas fa-envelope" />
            </a>
            <a href="https://www.linkedin.com/in/sanjay-muraleedharan/" title="LinkedIn" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in" />
            </a>
            <a href="https://github.com/prof-sanjay" title="GitHub" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github" />
            </a>
          </div>
        </div>
      </div>
      <a href="#about" className="hero-scroll-hint" aria-label="Scroll down">
        <i className="fas fa-chevron-down" />
      </a>
    </section>
  )
}
