import "./styles/Career.css";
const experiences = [
  {role: "Junior Software Developer", company: "Uncommon.org", period: "Oct 2025 – Present",
    responsibilities: [
      "Build and maintain web applications for the organisation alongside teaching software development.",
      "Built a staff attendance tool so a team can see who has checked in and review working hours in one place.",
      "Reworked the attendance application behind the scenes and redesigned its interface, covering check-in, check-out and attendance history.",
      "Teach software development concepts and mentor learners alongside engineering work."],
    technologies: ["React", "TypeScript", "Next.js", "Convex", "Firebase"]},
  {role: "Junior Developer Intern", company: "Platinum IT Solutions", period: "Jun – Aug 2025",
    responsibilities: ["Completed a software development internship, gaining hands-on experience with web development fundamentals and professional engineering workflows."],
    technologies: ["Web Development", "Software Development"]}
];
const Career = () => (
  <section className="career-section section-container" id="experience">
    <div className="career-container"><h2>Experience</h2>
      <div className="career-timeline-list">{experiences.map((exp) => (
        <article key={exp.company} className="career-entry">
          <div className="career-entry-header"><div className="career-role"><h4>{exp.role}</h4><h5>{exp.company}</h5></div><span className="career-period">{exp.period}</span></div>
          <ul className="career-responsibilities">{exp.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="career-tech-used">{exp.technologies.map((tech) => <span key={tech} className="career-tech-tag">{tech}</span>)}</div>
        </article>
      ))}</div>
    </div>
  </section>
);
export default Career;
