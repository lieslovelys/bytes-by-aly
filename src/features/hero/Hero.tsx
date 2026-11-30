import { useRef, useState } from 'react'
import { Award } from 'lucide-react'
import { CodedFlower } from '../../components/CodedFlower'
import { achievementsList } from '../../data/achievements'
import { hero } from '../../data/hero'
import { site } from '../../data/site'

export function Hero() {
  const [achievementIndex, setAchievementIndex] = useState(0)
  const profileRef = useRef<HTMLDivElement>(null)
  const archRef = useRef<HTMLDivElement>(null)

  const nextAchievement = () => {
    setAchievementIndex((prev) => (prev + 1) % achievementsList.length)
  }

  return (
    <section id="top" aria-labelledby="hero-title" className="poster-hero">
      <div className="shell hero-shell">
        <div className="hero-composition">
          <div className="hero-copy min-w-0">
            <p className="poster-word hero-stagger hero-stagger-1">Developer Portfolio</p>
            <h1 id="hero-title" className="poster-name">
              <span className="hero-name-serif hero-stagger hero-stagger-2">Alyssa Mae</span>
              <span className="hero-name-sans hero-stagger hero-stagger-3">I. Esponilla</span>
            </h1>
            <p className="hero-role hero-stagger hero-stagger-4">
              <span className="hero-role-muted">Entry-level</span>{' '}
              <span className="hero-role-gold">Web Developer</span>
            </p>
            <p className="hero-intro hero-stagger hero-stagger-5">{site.intro}</p>
            <div className="hero-actions">
              <a href="#projects" className="hero-btn hero-btn-primary">
                View Projects
              </a>
              <a
                href="/resume.pdf"
                download="Alyssa-Mae-Esponilla-Resume.pdf"
                className="hero-btn hero-btn-secondary"
              >
                Download Resume
              </a>
            </div>
            <p className="availability-pill">
              <span className="status-dot" aria-hidden="true" />
              {hero.availability}
            </p>
          </div>

          <div ref={profileRef} className="hero-profile">
            <CodedFlower anchorRef={archRef} containerRef={profileRef} />

            <div ref={archRef} className="hero-arch-wrap">
              <span className="hero-arch-outline" aria-hidden="true" />
              <div className="hero-arch-frame">
                <img
                  src="/images/alymae.jpg"
                  alt="Portrait of Alyssa Mae I. Esponilla"
                  width={640}
                  height={800}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={nextAchievement}
              className="achievement-stack"
              aria-label="Click to switch achievement"
              title="Click to switch achievement"
            >
              {achievementsList.map((item, index) => {
                const offset = (index - achievementIndex + achievementsList.length) % achievementsList.length
                return (
                  <span
                    key={item.id}
                    className={`achievement-badge ${offset === 0 ? 'achievement-badge-front' : 'achievement-badge-back'}`}
                    style={{ zIndex: achievementsList.length - offset }}
                  >
                    <span className="achievement-medal">
                      <Award aria-hidden="true" className="size-5" />
                    </span>
                    <span className="achievement-copy">
                      <span className="achievement-rank">{item.rank}</span>
                      <span className="achievement-title">
                        <span>{item.title}</span>
                        {item.subtitle && <span className="block font-medium opacity-90">{item.subtitle}</span>}
                      </span>
                    </span>
                  </span>
                )
              })}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
