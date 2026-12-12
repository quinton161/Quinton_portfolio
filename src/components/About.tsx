import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I&apos;m a junior software developer and instructor at Uncommon.org.
          I work with React, TypeScript, Next.js and Convex to build practical web
          applications, including a staff attendance tool with live presence
          and timesheet reporting.
        </p>
        <p className="para">
          My experience includes a Firebase-to-Convex backend migration and mentoring
          learners. My independent projects explore responsive interfaces,
          Three.js and GSAP animation. I am interested in frontend and full-stack
          roles where I can contribute and grow as an engineer.
        </p>
        <div className="about-actions">
          <a
            href="/resume/Quinton_Ndlovu_Resume.pdf"
            download="Quinton_Ndlovu_Resume.pdf"
            className="btn-primary"
            data-cursor="disable"
          >
            Download CV
          </a>
          <div className="about-socials">
            <a
              href="https://github.com/quinton161"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/quinton-ndlovu-40b559341"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
