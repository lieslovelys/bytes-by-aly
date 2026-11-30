import { Fragment } from 'react'
import { marqueeItems } from '../data/hero'

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {marqueeItems.map((item, index) => (
        <Fragment key={`${hidden ? 'dup' : 'main'}-${index}`}>
          <span className="marquee-item">{item}</span>
          <span className="marquee-sep" aria-hidden="true">✦</span>
        </Fragment>
      ))}
    </div>
  )
}

export function MarqueeStrip() {
  return (
    <div className="marquee-strip" role="region" aria-label="Highlights">
      <div className="marquee-track">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  )
}
