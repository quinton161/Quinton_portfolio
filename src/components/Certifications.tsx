import "./styles/Certifications.css";
const certifications = [{"name": "Supervised Machine Learning: Regression and Classification", "issuer": "DeepLearning.AI and Stanford Online", "year": "Oct 2026", "link": "https://coursera.org/verify/S1E6EBRMLU3V"}, {"name": "AI Fundamentals", "issuer": "Google", "year": "Sep 2026", "link": "https://coursera.org/verify/GK0V9NYCJBY2"}, {"name": "Developing Front-End Apps with React", "issuer": "IBM", "year": "Aug 2026", "link": "https://coursera.org/verify/LP2S4ZVTYEDM"}, {"name": "Developing Back-End Apps with Node.js and Express", "issuer": "IBM", "year": "Aug 2026", "link": "https://coursera.org/verify/ORXKJRHI58FE"}, {"name": "Introduction to Cloud Computing", "issuer": "IBM", "year": "Jul 2026", "link": "https://coursera.org/verify/HE565ZFU0ILL"}, {"name": "Introduction to Software Engineering", "issuer": "IBM", "year": "Jul 2026", "link": "https://coursera.org/verify/Q1HCRI5WATGG"}];
const Certifications = () => (
  <section className="certs-section section-container" id="certifications">
    <h2>Course <span>certificates</span></h2>
    <p>Completed courses with individual Coursera verification links.</p>
    <div className="certs-grid">{certifications.map((cert) => (
      <article key={cert.name} className="cert-card"><span className="cert-year">{cert.year}</span><h3>{cert.name}</h3><p>{cert.issuer} / Coursera</p><a href={cert.link} target="_blank" rel="noreferrer" className="cert-link">Verify certificate ↗</a></article>
    ))}</div>
  </section>
);
export default Certifications;
