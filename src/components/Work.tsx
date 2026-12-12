import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import "./styles/Work.css";
import { gsap } from "gsap";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import projects from "../data/projects";

const CARD_OFFSET = 390; // horizontal distance between card centers (px)

const getProps = (absOffset: number) => ({
  scale:   absOffset === 0 ? 1       : absOffset === 1 ? 0.82  : 0.68,
  opacity: absOffset === 0 ? 1       : absOffset === 1 ? 0.45  : absOffset === 2 ? 0.12 : 0,
  zIndex:  projects.length - absOffset,
  rotateY: 0, // set per-card below
});

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating]   = useState(false);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  const animateToIndex = useCallback((newIndex: number) => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const offset    = i - newIndex;
      const absOffset = Math.abs(offset);
      const props     = getProps(absOffset);

      gsap.to(card, {
        x:       offset * CARD_OFFSET,
        rotateY: offset * -8,
        scale:   props.scale,
        opacity: props.opacity,
        zIndex:  props.zIndex,
        duration: 0.8,
        ease: "expo.out",
        onComplete: i === newIndex ? () => setIsAnimating(false) : undefined,
      });
    });
  }, []);

  // Set initial positions instantly on mount
  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      const offset    = i;
      const absOffset = Math.abs(offset);
      const props     = getProps(absOffset);
      gsap.set(card, {
        x:       offset * CARD_OFFSET,
        rotateY: offset * -8,
        scale:   props.scale,
        opacity: props.opacity,
        zIndex:  props.zIndex,
      });
    });
  }, []);

  const navigate = useCallback((dir: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    const newIndex = (currentIndex + dir + projects.length) % projects.length;
    setCurrentIndex(newIndex);
    animateToIndex(newIndex);
  }, [currentIndex, isAnimating, animateToIndex]);

  const goToIndex = useCallback((i: number) => {
    if (isAnimating || i === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(i);
    animateToIndex(i);
  }, [currentIndex, isAnimating, animateToIndex]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          Featured <span>Projects</span>
        </h2>

        <div className="work-carousel-outer">
          {/* Left arrow */}
          <button
            className="work-arrow work-arrow-left"
            onClick={() => navigate(-1)}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>

          {/* 3D Stage */}
          <div className="work-stage">
            {projects.map((project, index) => (
              <div
                key={project.slug}
                ref={(el) => { cardsRef.current[index] = el; }}
                className={`work-card ${index === currentIndex ? "work-card-active" : ""}`}
                onClick={() => goToIndex(index)}
              >
                {/* Image */}
                <div className="work-card-img">
                  <img src={project.image} alt={project.title} />
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="work-card-visit"
                    data-cursor="disable"
                    onClick={(e) => e.stopPropagation()}
                    aria-label={`Visit ${project.title}`}
                  >
                    <MdArrowOutward />
                  </a>
                </div>

                {/* Info */}
                <div className="work-card-body">
                  <span className="work-card-num">0{index + 1}</span>
                  <h3 className="work-card-title">{project.title}</h3>
                  <p className="work-card-cat">{project.category}</p>
                  <p className="work-card-desc">{project.description}</p>
                  <div className="work-card-tools">
                    <span>Tools &amp; Stack</span>
                    <div className="work-card-tech-tags">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="work-tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="work-card-links">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="work-link-btn"
                      data-cursor="disable"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View Details
                    </Link>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="work-link-btn"
                      data-cursor="disable"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Live Demo <MdArrowOutward />
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="work-link-btn"
                        data-cursor="disable"
                        onClick={(e) => e.stopPropagation()}
                      >
                        GitHub <FaGithub />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button
            className="work-arrow work-arrow-right"
            onClick={() => navigate(1)}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>
        </div>

        {/* Dot indicators */}
        <div className="work-dots">
          {projects.map((_, i) => (
            <button
              key={i}
              className={`work-dot ${i === currentIndex ? "work-dot-active" : ""}`}
              onClick={() => goToIndex(i)}
              data-cursor="disable"
              aria-label={`Go to project ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
