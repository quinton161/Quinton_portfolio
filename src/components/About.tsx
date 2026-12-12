import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">What I bring to your team</h3>
        <p className="para">
          I&apos;m Quinton, a software developer who enjoys making things useful.
          At Uncommon.org, I build web applications and teach software development.
          One example is a staff attendance tool that lets a team see who has
          checked in and review working hours in one place.
        </p>
        <p className="para">
          Building that tool meant working on both what people see and how the
          application works behind the scenes. Teaching has also given me
          practice explaining technical ideas and helping others work through
          problems. I want to bring that mix of building, design and communication
          to a team that cares about its users.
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
