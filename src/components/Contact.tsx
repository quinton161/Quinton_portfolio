import { MdArrowOutward } from "react-icons/md";
import ContactForm from "./ContactForm";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <ContactForm />
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="https://www.linkedin.com/in/quinton-ndlovu-40b559341"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — quinton-ndlovu
              </a>
            </p>
            <h4>Website</h4>
            <p>
              <a
                href="https://quintonndlovu.tech"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                quintonndlovu.tech
              </a>
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/quinton161"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/quinton-ndlovu-40b559341"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
