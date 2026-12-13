import { profile, focusAreas, journey } from "../data/content";
import Section from "./Section";

export default function About() {
  const facts = [
    ["Location", profile.location],
    ["Education", profile.education],
    ["Open to", profile.lookingFor],
  ];

  return (
    <Section id="about" label="01 / About" title="About me">
      <div className="about-grid">
        <div>
          {profile.photo && (
            <img className="about-photo" src={profile.photo} alt={profile.name} />
          )}
          <div className="about-text">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="chips chips-lg">
            {focusAreas.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <dl className="facts hud">
            {facts.map(([label, value]) => (
              <div key={label} className="fact">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="journey hud">
          <h3>My journey</h3>
          <ol>
            {journey.map((j) => (
              <li key={j.title} className={j.active ? "active" : ""}>
                <span className="journey-when">{j.when}</span>
                <h4>{j.title}</h4>
                <p>{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
