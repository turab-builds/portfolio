import { useEffect, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { profile, nav, links } from "../data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Highlight the nav link of the section currently on screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" onClick={() => setOpen(false)}>
          <span className="nav-mark" aria-hidden="true" />
          {profile.name}
        </a>

        <nav aria-label="Main" className={`nav-menu ${open ? "open" : ""}`}>
          <ul className="nav-links">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={active === n.id ? "active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          {links.resume && (
            <a className="btn btn-ghost nav-cta" href={links.resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          )}
          <a className="btn btn-primary nav-cta" href="#contact" onClick={() => setOpen(false)}>
            Hire me
          </a>
        </nav>

        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>
    </header>
  );
}
