import { services } from "../data/content";
import Section from "./Section";

export default function Services() {
  return (
    <Section
      id="services"
      label="04 / Services"
      title="How I can help"
      intro="Work I can take on for your business or team."
    >
      <div className="service-grid">
        {services.map((s) => (
          <article key={s.title} className="service hud">
            <h3>{s.title}</h3>
            <p className="service-text">{s.text}</p>
            <ul className="service-list">
              {s.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <ul className="chips">
              {s.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <a className="service-link" href="#contact">
              Ask about this →
            </a>
          </article>
        ))}
      </div>
    </Section>
  );
}
