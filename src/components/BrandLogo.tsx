export function BrandLogo() {
  return (
    <a href="#top" aria-label="Bytes by Aly, back to top" className="brand-link">
      <img
        src="/favicon.svg"
        alt=""
        width="38"
        height="38"
        aria-hidden="true"
        className="brand-mark"
      />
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
