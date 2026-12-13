import { useState } from "react";
import { FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { projects } from "../data/content";
import Section from "./Section";

function ProjectCard({ project }) {
  const { flow } = project;
  return (
    <article className="project hud">
      {project.image && <img className="project-img" src={project.image} alt={project.title} loading="lazy" />}
      <div className="project-body">
        <div className="project-head">
          <span className="project-cat">{project.category}</span>
          {project.status && <span className="badge">{project.status}</span>}
        </div>
        <h3>{project.title}</h3>
        {project.subtitle && <p className="project-sub">{project.subtitle}</p>}
        <p className="project-summary">{project.summary}</p>

        {flow && (
          <ol className="flow">
            <li><span>Trigger</span>{flow.trigger}</li>
            <li><span>Engine</span>{flow.engine}</li>
            <li><span>Action</span>{flow.action}</li>
          </ol>
        )}

        <ul className="chips">
          {project.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              <FaGithub aria-hidden="true" /> Code
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              <FaArrowUpRightFromSquare aria-hidden="true" /> Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section
      id="projects"
      label="03 / Work"
      title="Projects"
      intro="Things I've built, with the problem, the stack, and the code."
    >
      {projects.length === 0 ? (
        <div className="empty hud">
          <p className="empty-title">Projects will be added here.</p>
          <p>
            Each one will show the problem it solves, the stack behind it, and
            links to the code and a live demo.
          </p>
        </div>
      ) : (
        <>
          {categories.length > 2 && (
            <div className="filters" role="tablist" aria-label="Filter projects">
              {categories.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={filter === c}
                  className={filter === c ? "active" : ""}
                  onClick={() => setFilter(c)}
                >
                  {c} ({c === "All" ? projects.length : projects.filter((p) => p.category === c).length})
                </button>
              ))}
            </div>
          )}
          <div className="project-grid">
            {visible.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </>
      )}
    </Section>
  );
}
