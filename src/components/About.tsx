import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
         I'm Quinton Ndlovu, a full-stack developer building fast,
          responsive web apps with React, TypeScript, and Next.js. I recently shipped Uncommon Attendance, 
          a real-time team management app powered by Convex,
           and I bring the same eye for clean interfaces and smooth performance to every project — from client sites to internal tools.
            Based in Victoria Falls, Zimbabwe, available for remote work worldwide.
        </p>
        <div className="about-links">
          <a
            className="about-cv"
            href="/resume/Quinton_Ndlovu_Resume.docx"
            download="Quinton_Ndlovu_Resume.docx"
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
          >
            <TbNotes /> Download CV
          </a>
          <div className="about-socials">
            <a
              href="https://github.com/quinton161"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/quinton-ndlovu-40b559341"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="mailto:quintonndlovu161@gmail.com"
              data-cursor="disable"
              aria-label="Email"
            >
              <MdOutlineMail />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
