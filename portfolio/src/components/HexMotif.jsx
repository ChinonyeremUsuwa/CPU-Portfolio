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
        strokeLinejoin="round"
      />
      <path
        d="M10,11.5 V28.5 L20,34.2 L30,28.5 V11.5"
        fill="none"
        stroke={filled ? 'var(--parchment)' : stroke}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
