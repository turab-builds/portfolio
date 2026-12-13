import { SiPython, SiFastapi, SiLangchain, SiN8N, SiMake } from "react-icons/si";
import { FaJava } from "react-icons/fa6";

// LangGraph and Retell have no icon in the icon pack, so these two are drawn by hand.
function LangGraphIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
      <circle cx="5" cy="6" r="2.4" />
      <circle cx="19" cy="6" r="2.4" />
      <circle cx="12" cy="18" r="2.4" />
      <path d="M7.2 7l3.6 9M16.8 7l-3.6 9M7.6 6h8.8" />
    </svg>
  );
}

function RetellIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" {...props}>
      <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" />
    </svg>
  );
}

// Keys here are the "icon" values used in src/data/content.js
const icons = {
  python: SiPython,
  java: FaJava,
  fastapi: SiFastapi,
  langchain: SiLangchain,
  langgraph: LangGraphIcon,
  n8n: SiN8N,
  make: SiMake,
  retell: RetellIcon,
};

export default function TechIcon({ name }) {
  const Icon = icons[name];
  return Icon ? <Icon className="tech-icon" aria-hidden="true" /> : null;
}
