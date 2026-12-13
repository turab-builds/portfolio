import { profile, nav } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. {profile.role}, {profile.location}.
        </p>
        <ul>
          {nav.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`}>{n.label}</a>
            </li>
          ))}
          <li>
            <a href="#top">Top ↑</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
