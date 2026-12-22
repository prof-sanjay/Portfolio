export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-name">Sanjay Muraleedharan</p>
        <p className="footer-roles">
          Software Engineer &nbsp;&middot;&nbsp; ML Enthusiast &nbsp;&middot;&nbsp; Full Stack Developer
        </p>
        <div className="footer-links">
          <a href="mailto:sanjayinmarch11@gmail.com" aria-label="Email">
            <i className="fas fa-envelope" />
          </a>
          <a href="https://www.linkedin.com/in/sanjay-muraleedharan/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin-in" />
          </a>
          <a href="https://github.com/prof-sanjay" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github" />
          </a>
        </div>
        <p className="footer-copy">&copy; 2025 Sanjay Muraleedharan. All rights reserved.</p>
      </div>
    </footer>
  )
}
