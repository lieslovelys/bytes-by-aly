import { useEffect, useState } from 'react'

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const started = performance.now()
    let minimumTimer: ReturnType<typeof setTimeout>
    let exitTimer: ReturnType<typeof setTimeout>
    let disposed = false
    let finishing = false
    const controller = new AbortController()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const finish = () => {
      if (disposed || finishing) return
      finishing = true
      window.clearTimeout(fallbackTimer)
      minimumTimer = window.setTimeout(() => {
        setLeaving(true)
        exitTimer = window.setTimeout(onComplete,
          window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300)
      }, Math.max(0, 600 - (performance.now() - started)))
    }
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', () => resolve(), { once: true, signal: controller.signal })
    })
    const fallbackTimer = window.setTimeout(finish, 4000)
    void Promise.allSettled([loaded, document.fonts.ready]).then(finish)

    return () => {
      disposed = true
      controller.abort()
      window.clearTimeout(fallbackTimer)
      window.clearTimeout(minimumTimer)
      window.clearTimeout(exitTimer)
      document.body.style.overflow = previousOverflow
    }
  }, [onComplete])

  return (
    <div className="loading-screen" data-leaving={leaving} role="status" aria-live="polite">
      <div className="loading-screen-content">
        <div className="loading-screen-mark" aria-hidden="true">
          <svg className="loading-screen-flower" viewBox="0 0 100 100" width="88" height="88" focusable="false">
            <g fill="currentColor">
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <path
                  key={angle}
                  d="M50 45 C32 34 35 14 50 8 C65 14 68 34 50 45Z"
                  transform={`rotate(${angle} 50 50)`}
                  opacity={0.65 + angle / 1000}
                />
              ))}
            </g>
            <circle cx="50" cy="50" r="7" fill="var(--gold-tint)" />
          </svg>
        </div>
        <p className="loading-screen-title">Bytes by Aly</p>
        <p className="loading-screen-label">Loading portfolio…</p>
        <div className="loading-screen-track" aria-hidden="true"><span /></div>
      </div>
    </div>
  )
}
