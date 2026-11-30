import { useId } from 'react'

const PETAL_ANGLES = [0, 60, 120, 180, 240, 300] as const

export function BrandLogo() {
  const gradId = useId()
  return (
    <a href="#top" aria-label="Bytes by Aly, back to top" className="brand-link">
      <svg
        viewBox="0 0 64 64"
        width="38"
        height="38"
        aria-hidden="true"
        focusable="false"
        className="brand-mark"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--gold-tint)" />
            <stop offset="55%" stopColor="var(--gold)" />
            <stop offset="100%" stopColor="#9c7832" />
          </linearGradient>
        </defs>
        <path
          d="M15.5 20.5 L6.5 32 L15.5 43.5"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M48.5 20.5 L57.5 32 L48.5 43.5"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g transform="translate(32 32)">
          {PETAL_ANGLES.map((angle) => (
            <path
              key={angle}
              d="M0 0 C-5.4 -6 -5.4 -14 0 -20.5 C5.4 -14 5.4 -6 0 0 Z"
              fill={`url(#${gradId})`}
              transform={`rotate(${angle})`}
            />
          ))}
          <circle r="4.5" fill="var(--bg)" />
          <path
            d="M0 -5.6 L1.3 -1.3 L5.6 0 L1.3 1.3 L0 5.6 L-1.3 1.3 L-5.6 0 L-1.3 -1.3 Z"
            fill="var(--text)"
          />
        </g>
      </svg>
      <span className="brand-text font-brand">Bytes by Aly</span>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" className="brand-flower">
        <circle cx="12" cy="6.5" r="3" fill="var(--gold-tint)" />
        <circle cx="17.2" cy="10.3" r="3" fill="var(--gold-tint)" />
        <circle cx="15.2" cy="16.5" r="3" fill="var(--gold-tint)" />
        <circle cx="8.8" cy="16.5" r="3" fill="var(--gold-tint)" />
        <circle cx="6.8" cy="10.3" r="3" fill="var(--gold-tint)" />
        <circle cx="12" cy="12" r="2.6" fill="var(--gold)" />
      </svg>
    </a>
  )
}
