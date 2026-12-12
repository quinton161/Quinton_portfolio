import { PropsWithChildren } from "react";
import "./styles/Landing.css";
const Landing = ({ children }: PropsWithChildren) => (
  <section className="landing-section" id="landingDiv" aria-label="Introduction">
    <div className="landing-container"><div className="landing-intro">
      <p className="hero-kicker">Software developer &amp; instructor / Zimbabwe</p>
      <h2>Hi, I'm</h2>
      <h1>Quinton Ndlovu<br /><span>I turn ideas into software people can use.</span></h1>
      <p className="hero-subtitle">I build websites that make a business easy to understand and tools that make a team's day easier. I care about how the work looks, how it works, and whether people can actually use it.</p>
      <div className="hero-buttons">
        <a href="#work" className="btn-primary">See what I have built</a>
        <a href="mailto:quintonndlovu161@gmail.com?subject=An%20opportunity%20for%20Quinton" className="btn-secondary">Let's talk</a>
      </div>
      <p className="hero-contact"><a href="mailto:quintonndlovu161@gmail.com">quintonndlovu161@gmail.com</a></p>
      <div className="hero-tech-stack"><span>Built a staff attendance tool</span><span>Teach software development</span></div>
    </div></div>
    {children}
  </section>
);
export default Landing;
