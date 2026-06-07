import FadeIn from './FadeIn'

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Technical Expertise</span>
          <h2>Skills</h2>
          <div className="section-divider" />
        </div>
        <div className="skills-grid">

          <FadeIn className="skill-card">
            <div className="skill-card-header">
              <span className="skill-icon"><i className="fas fa-code" /></span>
              <h3>Programming Languages</h3>
            </div>
            <div className="badge-group">
              {['Python', 'C', 'Java', 'JavaScript'].map((s) => (
                <span key={s} className="badge">{s}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="skill-card">
            <div className="skill-card-header">
              <span className="skill-icon"><i className="fas fa-laptop-code" /></span>
              <h3>Web Development</h3>
            </div>
            <div className="badge-group">
              {['HTML', 'CSS', 'React', 'Node.js', 'Express.js', 'Flask', 'FastAPI'].map((s) => (
                <span key={s} className="badge">{s}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="skill-card">
            <div className="skill-card-header">
              <span className="skill-icon"><i className="fas fa-brain" /></span>
              <h3>AI &amp; Machine Learning</h3>
            </div>
            <div className="badge-group">
              {['Machine Learning', 'TensorFlow', 'CNN', 'Random Forest', 'RAG', 'LangGraph', 'LLM Integration'].map((s) => (
                <span key={s} className="badge">{s}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="skill-card">
            <div className="skill-card-header">
              <span className="skill-icon"><i className="fas fa-database" /></span>
              <h3>Databases</h3>
            </div>
            <div className="badge-group">
              {['MySQL', 'MongoDB', 'PostgreSQL', 'pgvector', 'DBMS'].map((s) => (
                <span key={s} className="badge">{s}</span>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="skill-card">
            <div className="skill-card-header">
              <span className="skill-icon"><i className="fas fa-tools" /></span>
              <h3>Tools &amp; Technologies</h3>
            </div>
            <div className="badge-group">
              {['Git', 'Docker', 'Playwright', 'REST API', 'MERN Stack', 'OpenRouter'].map((s) => (
                <span key={s} className="badge">{s}</span>
              ))}
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
