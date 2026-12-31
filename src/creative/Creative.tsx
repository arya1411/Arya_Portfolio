import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Home } from './Home'
import { Story } from './Story'

gsap.registerPlugin(useGSAP)

const sections = [
  'home',
  'about',
  'projects',
  'skills',
  'certificates',
  'contact',
]
const professionalIds: Record<string, string> = {
  home: 'top',
  about: 'profile',
  skills: 'technologies',
  certificates: 'certifications',
}

function Navbar({ home, story }: { home: boolean; story: boolean }) {
  const [section, setSection] = useState(story ? 'projects' : 'home')
  useEffect(() => {
    if (!home) return
    const panels = sections.map((id) => document.getElementById(id)!)
    const update = () => {
      const current = panels
        .filter(
          (panel) => panel.getBoundingClientRect().top <= innerHeight * 0.33,
        )
        .at(-1)
      setSection(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4
          ? 'contact'
          : (current?.id ?? 'home'),
      )
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [home])

  return (
    <nav className="comic-nav" aria-label="Main navigation">
      <div className="nav-sections">
        <a className="brand" href={home ? '#home' : '/creative'}>
          Arya.
        </a>
        {home ? (
          sections.slice(1).map((id) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={section === id ? 'location' : undefined}
            >
              {id}
            </a>
          ))
        ) : (
          <a href="/creative#projects">All projects</a>
        )}
      </div>
      <a
        className="side-switch"
        href={'/professional#' + (professionalIds[section] ?? section)}
      >
        Professional
      </a>
    </nav>
  )
}

export function Creative() {
  const path = location.pathname.replace(/\/+$/, '')
  const home = path === '' || path === '/creative'
  const story = path === '/creative/code-sentinel'
  const scope = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const hash = location.hash
    if (!hash) return
    const target = document.getElementById(hash.slice(1))
    if (!target) return
    target.scrollIntoView({ behavior: 'instant' })
    const initialScroll = window.scrollY
    let active = true
    void document.fonts.ready.then(() => {
      if (active && location.hash === hash && window.scrollY === initialScroll) {
        target.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => {
      active = false
    }
  }, [])

  useGSAP(() => {
    if (!home || location.hash) return
    const media = gsap.matchMedia()
    let coverPlayed = false
    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (coverPlayed || location.hash || window.scrollY > 0) return
      coverPlayed = true
      gsap
        .timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
        .from('.cover h1', { y: 18, scale: 0.96, opacity: 0.55, duration: 0.58 })
        .from('.cover .bubble', { y: 12, opacity: 0.6, duration: 0.48 }, 0.12)
        .from('.cover .sfx', { scale: 0.88, opacity: 0.35, duration: 0.44, stagger: 0.07 }, 0.22)
    })
    return () => media.revert()
  }, { scope })

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const panels = scope.current?.querySelectorAll('.page:not(#home) .panel')
    const seen = new WeakSet<Element>()
    const animations = new Set<Animation>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          const firstObservation = !seen.has(target)
          seen.add(target)
          if (!isIntersecting) continue
          observer.unobserve(target)
          if (!motion.matches) continue
          // Leave panels already visible on arrival in their final state.
          if (firstObservation && boundingClientRect.top < window.innerHeight) continue

          const animation = target.animate(
            [
              { transform: 'translateY(18px)', opacity: 0.72 },
              { transform: 'none', opacity: 1 },
            ],
            { duration: 450, easing: 'cubic-bezier(.22, 1, .36, 1)' },
          )
          animations.add(animation)
          const forget = () => animations.delete(animation)
          animation.onfinish = forget
          animation.oncancel = forget
        }
      },
      { rootMargin: '0px 0px 16px 0px' },
    )

    const cancelAnimations = () =>
      animations.forEach((animation) => animation.cancel())
    panels?.forEach((panel) => observer.observe(panel))
    motion.addEventListener('change', cancelAnimations)
    return () => {
      observer.disconnect()
      cancelAnimations()
      motion.removeEventListener('change', cancelAnimations)
    }
  }, [])

  return (
    <div className="creative" ref={scope}>
      <a
        className="skip"
        href={home ? '#projects' : story ? '#story' : '#missing'}
      >
        Skip to {home ? 'projects' : 'content'}
      </a>
      <Navbar home={home} story={story} />
      {home ? (
        <Home />
      ) : story ? (
        <Story />
      ) : (
        <main className="comic-wrap page missing" id="missing" tabIndex={-1}>
          <div className="panel yellow">
            <h1>404</h1>
            <p className="bubble">This page isn't in this issue.</p>
            <a className="btn" href="/creative">
              Back to the cover
            </a>
          </div>
        </main>
      )}
    </div>
  )
}
