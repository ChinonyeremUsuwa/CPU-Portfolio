export default function HelixDivider({ color = 'var(--sage)' }) {
  return (
    <svg
      viewBox="0 0 400 40"
      preserveAspectRatio="none"
      style={{ width: '100%', height: '40px', display: 'block' }}
      aria-hidden="true"
    >
      <path
        d="M0,20 C50,0 50,40 100,20 C150,0 150,40 200,20 C250,0 250,40 300,20 C350,0 350,40 400,20"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.5"
      />
      <path
        d="M0,20 C50,40 50,0 100,20 C150,40 150,0 200,20 C250,40 250,0 300,20 C350,40 350,0 400,20"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.5"
      />
    </svg>
  );
}
