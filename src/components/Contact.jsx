export default function Contact() {
  return (
<section id="contact" className="contact">
  <h2>Let’s Connect</h2>

  <p className="contact-intro">
    I actively write and share insights on equity research, IPO analysis,
    and financial markets. Feel free to connect or explore my work.
  </p>

  <div className="contact-cards">
    <a
      href="mailto:jaychougule5@gmail.com"
      className="contact-card"
    >
      <span>Email</span>
      <strong>Get in touch</strong>
    </a>

    <a
      href="https://www.linkedin.com/in/jay-chougule"
      target="_blank"
      className="contact-card"
    >
      <span>LinkedIn</span>
      <strong>Professional Profile</strong>
    </a>

    <a
      href="https://substack.com/@jaychougulefinance"
      target="_blank"
      className="contact-card highlight"
    >
      <span>Substack</span>
      <strong>Read My Market Insights</strong>
    </a>
  </div>
</section>

  );
}
