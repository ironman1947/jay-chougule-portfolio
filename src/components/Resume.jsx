export default function Resume() {
  return (
    <section id="resume" className="resume">
      <h2>Resume</h2>
      <p>
        You can view or download my resume for a detailed overview of my
        academic background, skills, and professional experience.
      </p>

      <div className="resume-buttons">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn primary"
        >
          View Resume
        </a>

        <a href="/resume.pdf" download className="btn secondary">
          Download Resume
        </a>
      </div>
    </section>
  );
}
