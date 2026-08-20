import { MdCopyright } from "react-icons/md";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import "./styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section section-container">
      <div className="footer-container">
        <div className="footer-links">
          <a
            href="https://github.com/quinton161"
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
          >
            <FaGithub /> GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/quinton-ndlovu-40b559341"
            target="_blank"
            rel="noreferrer"
            data-cursor="disable"
          >
            <FaLinkedinIn /> LinkedIn
          </a>
          <a
            href="mailto:quintonndlovu161@gmail.com"
            data-cursor="disable"
          >
            <MdOutlineMail /> Email
          </a>
        </div>
        <h5>
          <MdCopyright /> {new Date().getFullYear()} Quinton Ndlovu
        </h5>
      </div>
    </footer>
  );
};

export default Footer;
