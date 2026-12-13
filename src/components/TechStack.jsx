import { techStack } from "../data/content";
import TechIcon from "./TechIcon";
import Section from "./Section";

export default function TechStack() {
  return (
    <Section id="stack" label="02 / Stack" title="Tech stack" intro="The tools I build with.">
      <div className="stack-groups">
        {techStack.map((g) => (
          <div key={g.group} className="stack-group">
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((t) => (
                <li key={t.name} className="tech">
                  <TechIcon name={t.icon} />
                  <span>{t.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
