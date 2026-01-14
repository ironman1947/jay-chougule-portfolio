import certifications from "../data/certifications";
import CertificateCard from "./CertificateCard";

export default function Certifications() {
  const sortedCerts = [...certifications].sort(
    (a, b) => b.featured - a.featured
  );

  return (
    <section id="certifications" className="certifications">
      <h2>Certifications</h2>

      <div className="certifications-grid">
        {sortedCerts.map((cert, index) => (
          <CertificateCard key={index} cert={cert} />
        ))}
      </div>
    </section>
  );
}
