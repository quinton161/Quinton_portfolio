import { smoother } from "./ScrollSetup";
import "./styles/Navbar.css";
const NavDock = () => (
  <nav className="recruiter-nav" aria-label="Main navigation">
    <a href="#landingDiv" className="navbar-title" aria-label="Quinton Ndlovu home">QN</a>
    <div className="recruiter-nav-links">
      {[["Experience", "experience"], ["Projects", "work"], ["Certificates", "certifications"], ["Contact", "contact"]].map(([label, id]) => (
        <a key={id} href={`#${id}`} onClick={(event) => {
          if (smoother) { event.preventDefault(); smoother.scrollTo(`#${id}`, true, "top 90px"); }
        }}>{label}</a>
      ))}
      <a href="/resume/Quinton_Ndlovu_Resume.pdf" target="_blank" rel="noreferrer">CV ↗</a>
    </div>
  </nav>
);
export default NavDock;
