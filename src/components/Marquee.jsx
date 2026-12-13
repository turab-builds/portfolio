import { techStack } from "../data/content";
import TechIcon from "./TechIcon";

// A slow, endless strip of your tools. The list is shown twice so the loop has no gap.
export default function Marquee() {
  const all = techStack.flatMap((g) => g.items);
  return (
    <div className="marquee" aria-label="Tools I work with">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {all.map((t) => (
              <li key={t.name}>
                <TechIcon name={t.icon} />
                {t.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
