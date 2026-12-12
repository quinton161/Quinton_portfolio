import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const pillars = [
  {
    title: "Full-Stack",
    subtitle: "Product, end to end",
    body: "I ship complete web apps — UI, APIs, data, and deploy — so a feature is usable, not just designed.",
    tags: ["React", "Next.js", "Convex", "Vercel"],
  },
  {
    title: "Frontend",
    subtitle: "Interfaces people actually use",
    body: "Responsive, fast interfaces with TypeScript and a bias for clarity, motion, and performance.",
    tags: ["TypeScript", "React", "CSS", "Accessibility"],
  },
  {
    title: "Backend",
    subtitle: "APIs and real-time data",
    body: "Auth, databases, and live updates. I care about clean models and code that stays maintainable.",
    tags: ["Node.js", "Python", "MongoDB", "Firebase"],
  },
  {
    title: "Interactive",
    subtitle: "Experiences, not pages",
    body: "3D, presence, and motion when they serve the product — from this portfolio to live team tools.",
    tags: ["Three.js", "GSAP", "Realtime", "WebGL"],
  },
];

const WhatBuild = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };

  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);

  return (
    <div className="whatIDO" id="what-build">
      <div className="what-box">
        <h2>
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> BUILD</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in what-build-grid">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="what-content what-noTouch"
              ref={(el) => setRef(el, index)}
            >
              <div className="what-border1">
                <svg height="100%">
                  <line
                    x1="0"
                    y1="0"
                    x2="100%"
                    y2="0"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="100%"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                </svg>
              </div>
              <div className="what-corner"></div>
              <div className="what-content-in">
                <h3>{pillar.title}</h3>
                <h4>{pillar.subtitle}</h4>
                <p>{pillar.body}</p>
                <h5>Skillset & tools</h5>
                <div className="what-content-flex">
                  {pillar.tags.map((tag) => (
                    <div key={tag} className="what-tags">
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatBuild;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);
    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
