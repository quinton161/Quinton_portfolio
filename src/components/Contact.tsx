import "./styles/Contact.css";
const Contact = () => (
  <section className="contact-section section-container" id="contact">
    <div className="contact-cta">
      <h3>Let's discuss your engineering team.</h3>
      <p>Open to frontend and full-stack developer roles, remote contracts and scoped web projects.</p>
      <a href="mailto:quintonndlovu161@gmail.com?subject=Development%20opportunity" className="btn-primary">Email Quinton</a>
    </div>
    <div className="contact-container">
      <h3>Get in touch</h3>
      <p className="contact-lead">Based in Victoria Falls, Zimbabwe (UTC+2). Include the role or project, location requirements and a brief description of your team.</p>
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
