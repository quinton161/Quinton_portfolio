import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";
import { MdArrowOutward, MdArrowBack } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import projects from "../data/projects";
import "../components/styles/ProjectDetail.css";

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="project-detail-section">
        <div className="project-detail-container">
          <h2>Project not found</h2>
          <Link to="/" className="project-back-link">
            <MdArrowBack /> Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="project-detail-section">
      <div className="project-detail-container">
        <Link to="/" className="project-back-link">
          <MdArrowBack /> Back to Portfolio
        </Link>

        <div className="project-detail-header">
          <div className="project-detail-meta">
            <span className="project-detail-year">{project.year}</span>
            <span className="project-detail-category">{project.category}</span>
          </div>
          <h1 className="project-detail-title">{project.title}</h1>
          <p className="project-detail-description">{project.description}</p>

          <div className="project-detail-links">
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="project-detail-btn primary"
            >
              Live Demo <MdArrowOutward />
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-detail-btn secondary"
              >
                GitHub <FaGithub />
              </a>
            )}
          </div>
        </div>

        <div className="project-detail-image">
          <img src={project.image} alt={project.title} />
        </div>

        <div className="project-detail-content">
          <section className="project-detail-section-content">
            <h2>The Problem</h2>
            <p>{project.problem}</p>
          </section>

          <section className="project-detail-section-content">
            <h2>My Solution</h2>
            <p>{project.solution}</p>
          </section>

          <section className="project-detail-section-content">
            <h2>Features</h2>
            <ul className="project-detail-features">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          <section className="project-detail-section-content">
            <h2>Technologies Used</h2>
            <div className="project-detail-tech">
              {project.technologies.map((tech) => (
                <span key={tech} className="project-detail-tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="project-detail-section-content">
            <h2>Challenges</h2>
            <p>{project.challenges}</p>
          </section>

          <section className="project-detail-section-content">
            <h2>What I Learned</h2>
            <p>{project.learned}</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
