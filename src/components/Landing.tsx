import { PropsWithChildren } from "react";
import "./styles/Landing.css";
const Landing = ({ children }: PropsWithChildren) => (
  <section className="landing-section" id="landingDiv" aria-label="Introduction">
    <div className="landing-container"><div className="landing-intro">
      <p className="hero-kicker">Victoria Falls, Zimbabwe / Open to remote roles</p>
      <h2>Hi, I'm</h2>
      <h1>Quinton Ndlovu<br /><span>Full-stack developer</span></h1>
      <p className="hero-subtitle">I build web applications with React, TypeScript, Next.js and Convex. At Uncommon.org, my work includes real-time attendance tools, backend migration and teaching software development.</p>
      <div className="hero-buttons">
        <a href="#work" className="btn-primary">Explore my projects</a>
        <a href="/resume/Quinton_Ndlovu_Resume.pdf" className="btn-secondary" target="_blank" rel="noreferrer">View CV</a>
      </div>
      <p className="hero-contact"><a href="mailto:quintonndlovu161@gmail.com">quintonndlovu161@gmail.com</a></p>
      <div className="hero-tech-stack"><span>React</span><span>TypeScript</span><span>Next.js</span><span>Convex</span><span>Node.js</span></div>
    </div></div>
    {children}
  </section>
);
export default Landing;
