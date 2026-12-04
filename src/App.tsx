import { useCallback, useState } from 'react'
import { Footer } from './components/Footer'
import { LoadingScreen } from './components/LoadingScreen'
import { MarqueeStrip } from './components/MarqueeStrip'
import { NavBar } from './components/NavBar'
import { Starfield } from './components/Starfield'
import { About } from './features/about/About'
import { Contact } from './features/contact/Contact'
import { Education } from './features/education/Education'
import { Hero } from './features/hero/Hero'
import { Projects } from './features/projects/Projects'
import { Skills } from './features/skills/Skills'
import { useReveal } from './hooks/useReveal'

function App() {
  const [loading, setLoading] = useState(true)
  const completeLoading = useCallback(() => setLoading(false), [])
  useReveal()
  return (
    <>
    {loading && <LoadingScreen onComplete={completeLoading} />}
    <div className="page-layout" inert={loading} aria-hidden={loading ? true : undefined}>
      <div id="scroll-progress" className="scroll-progress" aria-hidden="true" />
      <div id="cursor-glow" className="cursor-glow" aria-hidden="true" />
      <div className="bg-grain" aria-hidden="true" />
      <Starfield />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-lg focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-accent"
      >
        Skip to content
      </a>

      <NavBar />

      <main id="main-content">
        <Hero />
        <MarqueeStrip />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
    </>
  )
}

export default App
