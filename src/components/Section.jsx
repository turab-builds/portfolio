import useReveal from "../hooks/useReveal";

// Shared wrapper: gives every section the same heading style and fade-in.
export default function Section({ id, label, title, intro, children }) {
  const ref = useReveal();
  return (
    <section id={id} className="section">
      <div className="container reveal" ref={ref}>
        <p className="eyebrow">{label}</p>
        <h2 className="section-title">{title}</h2>
        {intro && <p className="section-intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
