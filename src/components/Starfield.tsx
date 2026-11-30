const SPARKLE_PATH = 'M12 1l2.2 8.8L23 12l-8.8 2.2L12 23l-2.2-8.8L1 12l8.8-2.2Z'

// Distributed across the full page height so each section has its own twinkling stars
const SPARKLE_STARS = [
  { id: 'lg-1', size: 'lg', style: 'star-pos-1' },
  { id: 'lg-2', size: 'lg', style: 'star-pos-2' },
  { id: 'lg-3', size: 'lg', style: 'star-pos-3' },
  { id: 'lg-4', size: 'lg', style: 'star-pos-4' },
  { id: 'lg-5', size: 'lg', style: 'star-pos-5' },
  { id: 'md-1', size: 'md', style: 'star-pos-6' },
  { id: 'md-2', size: 'md', style: 'star-pos-7' },
  { id: 'md-3', size: 'md', style: 'star-pos-8' },
  { id: 'md-4', size: 'md', style: 'star-pos-9' },
  { id: 'md-5', size: 'md', style: 'star-pos-10' },
  { id: 'sm-1', size: 'sm', style: 'star-pos-11' },
  { id: 'sm-2', size: 'sm', style: 'star-pos-12' },
  { id: 'sm-3', size: 'sm', style: 'star-pos-13' },
  { id: 'sm-4', size: 'sm', style: 'star-pos-14' },
  { id: 'sm-5', size: 'sm', style: 'star-pos-15' },
  { id: 'sm-6', size: 'sm', style: 'star-pos-16' },
] as const

const STAR_DOTS = Array.from({ length: 24 }, (_, i) => `star-d${i + 1}`)

export function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {SPARKLE_STARS.map((star) => (
        <svg key={star.id} className={`star-sparkle star-${star.size} ${star.style}`} viewBox="0 0 24 24">
          <path d={SPARKLE_PATH} />
        </svg>
      ))}
      {STAR_DOTS.map((dotClass) => (
        <span key={dotClass} className={`star-dot ${dotClass}`} />
      ))}
    </div>
  )
}
