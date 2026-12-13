// The arc reactor: the one animated centrepiece of the page.
// Pure SVG + CSS, no libraries. Animation is disabled for people who
// prefer reduced motion (see index.css).
export default function ArcReactor() {
  const coils = Array.from({ length: 10 }, (_, i) => i * 36);

  return (
    <svg
      className="reactor"
      viewBox="0 0 400 400"
      role="img"
      aria-label="Arc reactor illustration"
    >
      <defs>
        <radialGradient id="core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#9bf0ff" />
          <stop offset="100%" stopColor="#1fa9d6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7ee8ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7ee8ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="200" r="195" fill="url(#halo)" />

      <g className="reactor-spin-slow">
        <circle cx="200" cy="200" r="182" fill="none" stroke="#f0b429" strokeWidth="1.5" strokeDasharray="2 10" />
        <circle cx="200" cy="200" r="170" fill="none" stroke="#f0b429" strokeOpacity="0.5" strokeWidth="1" />
      </g>

      <circle cx="200" cy="200" r="150" fill="#120d0f" stroke="#c8201b" strokeWidth="4" />
      <circle cx="200" cy="200" r="138" fill="none" stroke="#f0b429" strokeOpacity="0.35" strokeWidth="1" />

      <g className="reactor-spin-fast">
        {coils.map((deg) => (
          <rect
            key={deg}
            x="188"
            y="62"
            width="24"
            height="44"
            rx="3"
            fill="#1a1316"
            stroke="#7ee8ff"
            strokeWidth="1.5"
            transform={`rotate(${deg} 200 200)`}
          />
        ))}
      </g>

      <circle cx="200" cy="200" r="86" fill="none" stroke="#7ee8ff" strokeOpacity="0.7" strokeWidth="2" />
      <g className="reactor-spin-slow">
        <circle cx="200" cy="200" r="68" fill="none" stroke="#f0b429" strokeOpacity="0.8" strokeWidth="3" strokeDasharray="6 8" />
      </g>
      <circle cx="200" cy="200" r="58" fill="none" stroke="#7ee8ff" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle className="reactor-core" cx="200" cy="200" r="52" fill="url(#core)" />
      <circle cx="200" cy="200" r="16" fill="#ffffff" />
    </svg>
  );
}
