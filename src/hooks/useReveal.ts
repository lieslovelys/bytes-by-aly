import { useEffect } from 'react'

const REVEAL_SELECTOR = [
  'main section:not(#top)',
  '.hero-copy',
  '.hero-profile',
  '.bento-item',
  '.skill-chip',
  '.education-entry',
  '#about dl > div',
  '#contact article',
  '#contact aside',
  '.footer-content > div',
].join(', ')

const STAGGER_MS = 85

/** Observe elements for one-time fade-up reveals, scroll progress, and desktop cursor glow. */
export function useReveal() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const seen = new WeakSet<Element>()

    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach(({ target, isIntersecting }) => {
                if (!isIntersecting) return
                target.setAttribute('data-visible', 'true')
                observer?.unobserve(target)
              })
            },
            { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
          )
        : null

    const parentCounts = new WeakMap<Element, number>()
    let discoverRaf = 0

    const discover = () => {
      discoverRaf = 0
      document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
        if (seen.has(element)) return
        seen.add(element)

        const parent = element.parentElement
        const staggerIndex = parent ? (parentCounts.get(parent) ?? 0) : 0
        if (parent) parentCounts.set(parent, staggerIndex + 1)
        if (element instanceof HTMLElement) {
          element.style.setProperty('--reveal-delay', `${(staggerIndex % 8) * STAGGER_MS}ms`)
        }

        element.classList.add('scroll-reveal')
        if (media.matches || !observer) {
          element.setAttribute('data-visible', 'true')
        } else {
          element.setAttribute('data-visible', 'false')
          observer.observe(element)
        }
      })
    }

    const scheduleDiscover = () => {
      if (discoverRaf) return
      discoverRaf = window.requestAnimationFrame(discover)
    }

    const revealAll = () => {
      if (!media.matches) return
      document.querySelectorAll('.scroll-reveal').forEach((element) => {
        element.setAttribute('data-visible', 'true')
      })
    }

    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return
      const element = event.target.closest('.scroll-reveal')
      if (!element) return
      element.setAttribute('data-reveal-immediate', '')
      element.setAttribute('data-visible', 'true')
      observer?.unobserve(element)
    }

    // Top scroll progress bar (compositor-only transform: scaleX)
    const progressEl = document.getElementById('scroll-progress')
    let scrollRaf = 0
    const updateProgress = () => {
      scrollRaf = 0
      if (!progressEl) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      progressEl.style.transform = `scaleX(${ratio})`
    }
    const onScroll = () => {
      if (scrollRaf) return
      scrollRaf = window.requestAnimationFrame(updateProgress)
    }
    updateProgress()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    // Subtle desktop-only cursor glow
    const glowEl = document.getElementById('cursor-glow')
    let glowRaf = 0
    let targetX = -999
    let targetY = -999
    const onPointerMove = (event: PointerEvent) => {
      if (media.matches || !finePointer.matches || event.pointerType !== 'mouse' || !glowEl) return
      targetX = event.clientX
      targetY = event.clientY
      if (glowRaf) return
      glowRaf = window.requestAnimationFrame(() => {
        glowRaf = 0
        glowEl.style.opacity = '1'
        glowEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
      })
    }
    const onPointerLeave = () => {
      if (glowEl) glowEl.style.opacity = '0'
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)

    discover()
    const root = document.getElementById('root')
    const mutations = new MutationObserver(scheduleDiscover)
    if (root) mutations.observe(root, { childList: true, subtree: true })

    media.addEventListener('change', revealAll)
    document.addEventListener('focusin', revealFocused)

    return () => {
      observer?.disconnect()
      mutations.disconnect()
      media.removeEventListener('change', revealAll)
      document.removeEventListener('focusin', revealFocused)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf)
      if (glowRaf) window.cancelAnimationFrame(glowRaf)
      if (discoverRaf) window.cancelAnimationFrame(discoverRaf)
      document.querySelectorAll('.scroll-reveal').forEach((element) => {
        element.classList.remove('scroll-reveal')
        element.removeAttribute('data-visible')
        element.removeAttribute('data-reveal-immediate')
      })
    }
  }, [])
}
