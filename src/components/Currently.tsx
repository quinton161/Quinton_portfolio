import "./styles/Currently.css";

const current = [
  {
    label: "Ownership",
    title: "See the work through",
    detail: "I work across the interface and the underlying application, rather than stopping at a mockup. My projects include deployed websites and a working staff attendance tool.",
  },
  {
    label: "Communication",
    title: "Make room for questions",
    detail: "Teaching means listening, explaining decisions and working through problems with other people. Those habits matter just as much when building software together.",
  },
  {
    label: "Learning",
    title: "Keep building on the fundamentals",
    detail: "Alongside practical development, I have completed courses in web development, cloud computing, AI fundamentals and supervised machine learning.",
  },
  {
    label: "Next step",
    title: "Find a team to contribute to",
    detail: "I am open to frontend and full-stack roles, remote contracts and web projects where I can build useful things and continue growing as a developer.",
  },
];

const Currently = () => {
  return (
    <section className="currently-section section-container" id="currently">
      <h2>
        How I <span>work</span>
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
