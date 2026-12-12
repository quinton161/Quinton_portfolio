import "./styles/TechPills.css";

export const TECH = [
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "Node.js",
  "MongoDB",
  "Firebase",
  "Convex",
  "JavaScript",
  "Express",
  "MySQL",
];

const TechPills = () => {
  return (
    <section className="tech-pills-section section-container" id="tech">
      <h2>
        Tech <span>Stack</span>
      </h2>
      <ul className="tech-pills">
        {TECH.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
};

export default TechPills;
