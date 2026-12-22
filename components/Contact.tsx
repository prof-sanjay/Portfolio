import FadeIn from './FadeIn'

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Let&apos;s Connect</span>
          <h2>Get In Touch</h2>
          <div className="section-divider" />
          <p className="section-sub">
            Open to collaborations, opportunities, and conversations. Feel free to reach out!
          </p>
        </div>
        <div className="contact-grid">

          <FadeIn>
            <a href="mailto:sanjayinmarch11@gmail.com" className="contact-card">
              <div className="contact-icon-wrap email">
                <i className="fas fa-envelope" />
              </div>
              <h3>Email</h3>
              <p>sanjayinmarch11@gmail.com</p>
            </a>
          </FadeIn>

          <FadeIn>
            <a href="tel:+918592017623" className="contact-card">
              <div className="contact-icon-wrap phone">
                <i className="fas fa-phone" />
              </div>
              <h3>Phone</h3>
              <p>+91 85920 17623</p>
            </a>
          </FadeIn>

          <FadeIn>
            <a href="https://www.linkedin.com/in/sanjay-muraleedharan/" className="contact-card" target="_blank" rel="noopener noreferrer">
              <div className="contact-icon-wrap linkedin">
                <i className="fab fa-linkedin-in" />
              </div>
              <h3>LinkedIn</h3>
              <p>Connect with me</p>
            </a>
          </FadeIn>

          <FadeIn>
            <a href="https://github.com/prof-sanjay" className="contact-card" target="_blank" rel="noopener noreferrer">
              <div className="contact-icon-wrap github">
                <i className="fab fa-github" />
              </div>
              <h3>GitHub</h3>
              <p>View my repositories</p>
            </a>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
