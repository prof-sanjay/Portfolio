import FadeIn from './FadeIn'

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What I&apos;ve Built</span>
          <h2>Projects</h2>
          <div className="section-divider" />
        </div>
        <div className="projects-grid">

          <FadeIn className="project-card">
            <div className="project-top">
              <div className="project-icon-wrap">
                <i className="fas fa-robot" />
              </div>
              <div className="project-title-area">
                <h3>AI-Powered Real Estate Assistant</h3>
                <span className="project-label">Telegram Bot + RAG System</span>
              </div>
              <a
                href="https://t.me/Builderstestbot"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                aria-label="View project"
              >
                <i className="fas fa-arrow-up-right-from-square" />
              </a>
            </div>
            <p className="project-desc">
              A Telegram-based AI assistant for real estate queries, enabling conversational
              property search, comparison, and market analysis without a traditional UI.
              Powered by a full Retrieval-Augmented Generation pipeline for intelligent responses.
            </p>
            <ul className="project-features">
              <li>Conversational property search &amp; market analysis via Telegram</li>
              <li>RAG pipeline with PostgreSQL vector search (pgvector) &amp; LangGraph</li>
              <li>End-to-end data pipeline: web scraping, normalization, vector embeddings</li>
              <li>LLM integration via OpenRouter; containerized with Docker</li>
            </ul>
            <div className="project-stack">
              {['Python', 'FastAPI', 'PostgreSQL', 'LangGraph', 'Docker', 'OpenRouter', 'Playwright'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="project-card">
            <div className="project-top">
              <div className="project-icon-wrap">
                <i className="fas fa-book-open" />
              </div>
              <div className="project-title-area">
                <h3>REFLECT</h3>
                <span className="project-label">Diary &amp; Journal Web Application</span>
              </div>
              <a
                href="https://github.com/Niranjan832/Reflect"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                aria-label="View project on GitHub"
              >
                <i className="fas fa-arrow-up-right-from-square" />
              </a>
            </div>
            <p className="project-desc">
              A full-featured MERN-stack daily journal web application with a React frontend
              and REST APIs for managing personal reflections and diary entries with ease.
            </p>
            <ul className="project-features">
              <li>Full CRUD functionality for journal entries</li>
              <li>React-based responsive and intuitive frontend</li>
              <li>RESTful API backend with Node.js and Express.js</li>
              <li>MongoDB for persistent and scalable data storage</li>
            </ul>
            <div className="project-stack">
              {['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="project-card">
            <div className="project-top">
              <div className="project-icon-wrap">
                <i className="fas fa-seedling" />
              </div>
              <div className="project-title-area">
                <h3>PLANTEX</h3>
                <span className="project-label">Crop Recommendation &amp; Disease Detection</span>
              </div>
              <a
                href="https://github.com/prof-sanjay/Crop-Recommendation-and-Leaf-Detection-System"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
                aria-label="View project on GitHub"
              >
                <i className="fas fa-arrow-up-right-from-square" />
              </a>
            </div>
            <p className="project-desc">
              An intelligent web system that recommends optimal crops based on soil and
              environmental data, and detects plant leaf diseases from uploaded images
              using deep learning models.
            </p>
            <ul className="project-features">
              <li>Crop recommendation using Random Forest classifier</li>
              <li>Plant disease detection using CNN model from images</li>
              <li>Real-time analysis and prediction output</li>
              <li>Built with Python, TensorFlow, and Flask</li>
            </ul>
            <div className="project-stack">
              {['Python', 'TensorFlow', 'Flask', 'CNN', 'Random Forest'].map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
