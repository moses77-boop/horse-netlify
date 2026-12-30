// A simple horseshoe: a thick U shape with nail holes
const HOLES = [
  [16, 18],
  [16, 28],
  [20.7, 45.3],
  [32, 50],
  [43.3, 45.3],
  [48, 28],
  [48, 18],
]

export default function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M16 8 V34 a16 16 0 0 0 32 0 V8"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
      />
      {HOLES.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} className="logo-hole" cx={cx} cy={cy} r="1.9" />
      ))}
    </svg>
  )
}
