// A single benzene-ring style hexagon, used as a recurring structural
// mark that literally traces the "reaction pathway" of the page —
// each section is a node, connected by bonds (see .connector-line).
export default function HexMotif({ size = 28, stroke = 'var(--coral)', filled = false, style = {} }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      style={style}
      aria-hidden="true"
    >
      <polygon
        points="20,3 35,11.5 35,28.5 20,37 5,28.5 5,11.5"
        fill={filled ? stroke : 'none'}
        stroke={stroke}
        strokeWidth="2"
      />
    </svg>
  );
}
