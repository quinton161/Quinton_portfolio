import { currently } from "../data/siteData";
import "./styles/Currently.css";

const Currently = () => {
  return (
    <div className="currently-section section-container" id="currently">
      <div className="currently-container">
        <h2 className="currently-title">Currently</h2>
        <div className="currently-grid">
          {currently.map((group) => (
            <div className="currently-box" key={group.label}>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Currently;
