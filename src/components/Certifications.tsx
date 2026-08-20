import { MdArrowOutward } from "react-icons/md";
import { certifications } from "../data/siteData";
import "./styles/Certifications.css";

const Certifications = () => {
  return (
    <div className="certs-section section-container" id="certifications">
      <div className="certs-container">
        <h2 className="certs-title">Certifications</h2>
        <div className="certs-grid">
          {certifications.map((cert) => (
            <div className="certs-card" key={cert.title}>
              <h4>{cert.issuer}</h4>
              <h3>{cert.title}</h3>
              <div className="certs-card-footer">
                <h5>{cert.year}</h5>
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="disable"
                  >
                    View <MdArrowOutward />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Certifications;
