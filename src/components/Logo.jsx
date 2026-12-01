/*
 * IITM BS Hub mark — a crimson "hub node": one central node linked to
 * three satellites. Reads as a hub of links and a knowledge graph.
 * Renders crisply at any size; use `size` for the badge edge in px.
 */
const Logo = ({ size = 36, className = '', title = 'IITM BS Hub' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    role="img"
    aria-label={title}
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="4" y="4" width="92" height="92" rx="24" fill="var(--primary, #B3122B)" />
    <g stroke="#fff" strokeWidth="7" strokeLinecap="round">
      <line x1="50" y1="49" x2="50" y2="25" />
      <line x1="50" y1="49" x2="29" y2="68" />
      <line x1="50" y1="49" x2="71" y2="68" />
    </g>
    <g fill="#fff">
      <circle cx="50" cy="25" r="8" />
      <circle cx="29" cy="68" r="7" />
      <circle cx="71" cy="68" r="7" />
      <rect x="40" y="39" width="20" height="20" rx="6" />
    </g>
  </svg>
);

export default Logo;
