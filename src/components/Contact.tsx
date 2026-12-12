import "./styles/Contact.css";
const Contact = () => (
  <section className="contact-section section-container" id="contact">
    <div className="contact-cta">
      <h3>Looking for someone who can help build it?</h3>
      <p>I am looking for a team where I can build useful things, take responsibility for my work and keep learning. If that sounds like your team, I would love to talk.</p>
      <a href="mailto:quintonndlovu161@gmail.com?subject=Development%20opportunity" className="btn-primary">Let's start a conversation</a>
    </div>
    <div className="contact-container">
      <h3>Get in touch</h3>
      <p className="contact-lead">Hiring for your team or looking for help with a project? Tell me what you are working on and where you need a hand. Based in Victoria Falls, Zimbabwe (UTC+2), and open to remote opportunities.</p>
      <p className="contact-email"><a href="mailto:quintonndlovu161@gmail.com">quintonndlovu161@gmail.com</a></p>
      <div className="site-footer">
        <a href="https://github.com/quinton161" target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/quinton-ndlovu-40b559341" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href="/resume/Quinton_Ndlovu_Resume.pdf" target="_blank" rel="noreferrer">CV (PDF) ↗</a>
      </div>
      <p>Quinton Ndlovu © {new Date().getFullYear()}</p>
    </div>
  </section>
);
export default Contact;
