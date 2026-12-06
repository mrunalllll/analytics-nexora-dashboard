export default function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="nexora-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b8cff" />
          <stop offset="1" stopColor="#4fd8c4" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="10" fill="url(#nexora-mark)" />
      <path
        d="M10 22V10l12 12V10"
        fill="none"
        stroke="#0a0d1c"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
