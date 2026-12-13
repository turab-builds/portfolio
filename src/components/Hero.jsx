import { FaArrowRight } from "react-icons/fa6";
import { profile, techStack, focusAreas } from "../data/content";
import ArcReactor from "./ArcReactor";

export default function Hero() {
  // Stats are counted from your data, so they are always true.
  const toolCount = techStack.reduce((n, g) => n + g.items.length, 0);
  const stats = [
    { value: focusAreas.length, label: "Focus areas" },
    { value: toolCount, label: "Tools in my stack" },
    { value: "UTC+5", label: "Time zone" },
  ];

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-status">
            <span className="dot" aria-hidden="true" />
            Open to {profile.lookingFor.toLowerCase()}
          </p>
          <p className="hero-role">{profile.role}</p>
          <h1>
            <span>{profile.headlineTop}</span>
            <span className="accent">{profile.headlineAccent}</span>
            <span>{profile.headlineBottom}</span>
          </h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore my work <FaArrowRight aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Let's connect
            </a>
          </div>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-art">
          <ArcReactor />
        </div>
      </div>
    </section>
  );
}
