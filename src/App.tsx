import { useEffect, useLayoutEffect, useState } from 'react'
import { Hero } from './components/Hero'
import { ProfileSection } from './components/ProfileSection'
import { TechnologiesSection } from './components/TechnologiesSection'
import { ProjectsSection } from './components/ProjectsSection'
import { CertificationsSection } from './components/CertificationsSection'
import { FooterSection } from './components/FooterSection'
import { CustomCursor } from './components/CustomCursor'

export default function App() {
  const introPage = window.location.pathname === '/intro' || window.location.pathname === '/intro/'
  const [opening, setOpening] = useState(() => {
    if (introPage) return true
    if (window.location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try { return !sessionStorage.getItem('portfolio-opening-seen') } catch { return true }
  })

  useEffect(() => {
    if (!opening) return
    try { sessionStorage.setItem('portfolio-opening-seen', '1') } catch { /* Storage is optional. */ }
    if (introPage) return
    const finish = () => setOpening(false)
    const timer = window.setTimeout(finish, 1500)
    window.addEventListener('hashchange', finish)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('hashchange', finish)
    }
  }, [opening, introPage])

  useLayoutEffect(() => {
    if (opening) return
    const scrollToHash = () => {
      if (!window.location.hash) return
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: 'start' })
    }
    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    return () => {
      window.removeEventListener('hashchange', scrollToHash)
    }
  }, [opening])

  if (opening) return (
    <main className={introPage ? 'portfolio-opening portfolio-opening--preview' : 'portfolio-opening'} aria-label="Portfolio introduction">
      <div className="portfolio-opening__signature">
        <small>Initializing portfolio</small>
        <strong>Arya Patel<span>.</span></strong>
        <div className="portfolio-opening__line" aria-hidden="true"><i /></div>
      </div>
      {introPage
        ? <a href="/professional#top">Enter portfolio ↗</a>
        : <button type="button" onClick={() => setOpening(false)}>Skip intro ↗</button>}
    </main>
  )

  return (
    <>
      <a className="skip-link" href="#projects">Skip to selected work</a>
      <main>
        <CustomCursor />
        <Hero />
        <ProfileSection />
        <TechnologiesSection />
        <ProjectsSection />
        <CertificationsSection />
        <FooterSection />
      </main>
    </>
  )
}
