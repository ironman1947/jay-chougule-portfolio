export default function CertificateCard({ cert }) {
  return (
    <div className={`certificate-card ${cert.featured ? "featured" : ""}`}>
      <h3>{cert.title}</h3>
      <p>{cert.issuer}</p>
      <span>{cert.year}</span>

      <a
        href={cert.file}
        target="_blank"
        rel="noopener noreferrer"
        className="btn secondary"
      >
        View Certificate
      </a>
    </div>
  );
}
