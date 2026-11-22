/**
 * Fundo do hero: wallpaper de vidro desenhado em SVG, com as formas à deriva bem devagar.
 * O movimento só existe sem `prefers-reduced-motion` (veja page.css).
 */
export function HeroBackground() {
  return (
    <svg
      className="hero__bg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="hb-base" cx="50%" cy="45%" r="75%">
          <stop offset="0" stopColor="#0b1c4a" />
          <stop offset="1" stopColor="#03081a" />
        </radialGradient>
        <linearGradient id="hb-teal" x1="0.15" y1="0" x2="0.7" y2="1">
          <stop offset="0" stopColor="#6fe0c4" />
          <stop offset="0.35" stopColor="#2f9f8c" />
          <stop offset="1" stopColor="#04201d" />
        </linearGradient>
        <linearGradient id="hb-glass" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#a9c2ff" />
          <stop offset="0.5" stopColor="#4f6fe0" />
          <stop offset="1" stopColor="#14217a" />
        </linearGradient>
        <radialGradient id="hb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#58b4ff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#58b4ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hb-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d6e6ff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#3d7be0" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      <rect width="1600" height="1000" fill="url(#hb-base)" />
      <circle cx="1500" cy="980" r="460" fill="url(#hb-glow)" />

      <g className="hero__shape hero__shape--teal">
        <circle cx="190" cy="780" r="560" fill="url(#hb-teal)" />
        <circle cx="190" cy="780" r="560" fill="none" stroke="url(#hb-rim)" strokeWidth="3" />
        <circle cx="190" cy="780" r="548" fill="none" stroke="#9ff0dc" strokeOpacity="0.35" strokeWidth="2" />
      </g>

      <g className="hero__shape hero__shape--glass">
        <ellipse cx="1290" cy="250" rx="330" ry="500" transform="rotate(24 1290 250)" fill="url(#hb-glass)" opacity="0.92" />
        <ellipse cx="1290" cy="250" rx="330" ry="500" transform="rotate(24 1290 250)" fill="none" stroke="url(#hb-rim)" strokeWidth="3" />
      </g>

      <g className="hero__shape hero__shape--arc">
        <circle cx="1100" cy="820" r="700" fill="#0a1a52" fillOpacity="0.28" />
        <circle cx="1100" cy="820" r="700" fill="none" stroke="#4d8cf0" strokeOpacity="0.85" strokeWidth="2.5" />
      </g>
    </svg>
  );
}
