import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "Uncommon Attendance",
    category: "Team Time-Tracking App",
    tools: "React, TypeScript, Convex, Real-time Presence, Vercel",
    image: "/images/uncommon.png",
    link: "https://uncommonattendance.vercel.app",
  },
  {
    title: "Suburbia Skates",
    category: "Skateboarding Brand & Store",
    tools: "React, Next.js, Responsive Design, E-commerce",
    image: "/images/Suburbian.png",
    link: "https://suburbia-skates.vercel.app",
  },
  {
    title: "Bakers Inn",
    category: "Bakery Brand Website",
    tools: "React, TypeScript, Modern UI, Vercel",
    image: "/images/bakers%20inn.png",
    link: "https://bakersinn.vercel.app",
  },
  {
    title: "Africa Boxing Hub",
    category: "Sports & Events Platform",
    tools: "React, Next.js, Responsive Design, Vercel",
    image: "/images/africa.png",
    link: "https://africa-boxing-hub.vercel.app",
  },
  {
    title: "Scrubworx Cleaning",
    category: "Cleaning Services Business Site",
    tools: "React, TypeScript, Landing Page, Vercel",
    image: "/images/scrubworx.png",
    link: "https://scrubworx-cleaning-website.vercel.app",
  },
  {
    title: "TechConnect",
    category: "Tech Community Platform",
    tools: "React, Next.js, Full-Stack, Vercel",
    image: "/images/techconnect.png",
    link: "https://techconnect-two.vercel.app",
  },
];


const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
