import "./styles/Currently.css";

const current = [
  {
    label: "Learning",
    title: "Advanced Next.js & backend development",
    detail: "Deeper patterns in server-side rendering, API routes, and backend architecture. Also exploring Three.js and modern web animation techniques.",
  },
  {
    label: "Building",
    title: "Full-stack applications & portfolio projects",
    detail: "Working on production-grade applications with real-time features, authentication, and clean architecture. This portfolio is one of them.",
  },
  {
    label: "Exploring",
    title: "Three.js, animations & modern web experiences",
    detail: "Pushing what's possible in the browser with 3D, motion, and interactive design — without sacrificing performance.",
  },
  {
    label: "Open to",
    title: "Opportunities & collaborations",
    detail: "Software development roles, interesting projects, and collaborations with people who care about building quality software.",
  },
];

const Currently = () => {
  return (
    <section className="currently-section section-container" id="currently">
      <h2>
        Current<span>ly</span>
      </h2>
      <div className="currently-grid">
        {current.map((item) => (
          <article key={item.label} className="currently-card">
            <h3>{item.label}</h3>
            <h4>{item.title}</h4>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Currently;
