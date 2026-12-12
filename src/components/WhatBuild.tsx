import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const pillars = [
  {
    title: "Build it",
    subtitle: "Turn an idea into something people can try",
    body: "I work on the screens, the behaviour behind them and the steps needed to get a web application online.",
    tags: ["Web applications", "Internal tools", "Working products"],
  },
  {
    title: "Simplify it",
    subtitle: "Make everyday tasks easier to handle",
    body: "My attendance work brings check-ins, live presence and working-hour history together so a team can find what it needs in one place.",
    tags: ["Everyday workflows", "Useful information", "Clear next steps"],
  },
  {
    title: "Shape it",
    subtitle: "Give people an experience they understand",
    body: "I combine interface design with development, thinking about how a page reads, how it behaves and how people move through it.",
    tags: ["Websites", "Interface design", "Interactive experiences"],
  },
  {
    title: "Explain it",
    subtitle: "Help people understand the work",
    body: "As a development instructor, I explain ideas, answer questions and guide learners through problems. I bring that same approach to working with a team.",
    tags: ["Teaching", "Mentoring", "Communication"],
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
          H<span className="hat-h2">OW</span>
          <div>
            I<span className="do-h2"> HELP</span>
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
                <h5>Where this helps</h5>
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
