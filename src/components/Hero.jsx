export default function Hero() {
  return (
<section id="home" className="hero">
  <div className="hero-grid">
    <div className="hero-content">
      <h1>Jay Chougule</h1>
      <h2>Equity Research & Financial Modeling</h2>
      <p>
        Finance MBA with hands-on experience in equity research, IPO analysis,
        REITs, and sectoral studies.
      </p>

      <div className="hero-buttons">
        <a href="#projects" className="btn primary">View Projects</a>
        <a href="/resume.pdf" target="_blank" className="btn secondary">
          Download Resume
        </a>
      </div>
    </div>

    <div className="hero-visual">
    <div className="hero-card">
        <img
        src="/profile.jpeg"
        alt="Jay Chougule"
        className="hero-photo"
        />

        <p><strong>Focus Areas</strong></p>
        <ul>
        <li>Equity Research</li>
        <li>IPO & Pre-IPO Analysis</li>
        <li>REITs & Risk Analysis</li>
        <li>Financial Modeling</li>
        </ul>
    </div>
    </div>
  </div>
</section>

  );
}
