import { sidePattern } from "./unboxing/sidePattern";

// Coordinates follow the folds of the side panel in the 1536 × 1024 hero.
const panel = "M1239 545 Q1368 366 1495 182 L1493 360 Q1366 561 1236 733 Z";

export function HeroBoxSide() {
  return (
    <svg className="hero-box-side" viewBox="0 0 1536 1024" aria-hidden="true">
      <defs>
        <path id="hero-panel" d={panel} />
        <clipPath id="hero-print">
          <use href="#hero-panel" />
        </clipPath>
        <linearGradient id="hero-ink" x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#792215" />
          <stop offset=".35" stopColor="#97301d" />
          <stop offset=".85" stopColor="#ae3924" />
          <stop offset="1" stopColor="#932915" />
        </linearGradient>
      </defs>
      <use href="#hero-panel" fill="url(#hero-ink)" />
      <g clipPath="url(#hero-print)">
        {/* Project three repeats of the print onto the receding face. */}
        <g transform="matrix(2.84 -4.04 -.15 8.65 1239 553)" fill="none" stroke="#e9a06f">
          <path d="M0 0H90V20H0ZM0 10H90" />
          {sidePattern(9).map(({ upper, lower }, column) => (
            <g key={column} transform={`translate(${column * 10} 0)`}>
              <path d={`M0 0V20 ${upper}`} />
              <path d={lower} transform="translate(0 10)" />
            </g>
          ))}
        </g>
        <use href="#hero-panel" fill="none" stroke="#521307" strokeWidth="4" strokeOpacity=".62" />
      </g>
      <path d="M1238 544 Q1367 366 1493 182" fill="none" stroke="#f5c69b" strokeWidth="1.8" />
      <path d="M1236 733 Q1366 561 1493 360" fill="none" stroke="#c5825f" strokeWidth="1.7" />
    </svg>
  );
}
