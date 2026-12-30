import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Home } from './Home'
import { Story } from './Story'
import gsap from 'gsap'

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
    target?.scrollIntoView()
    let active = true
    void document.fonts.ready.then(() => {
      if (active && location.hash === hash) target?.scrollIntoView()
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    const panels = [
      ...(scope.current?.querySelectorAll('.page:not(#home) .panel') ?? []),
    ]
    const directions = new Map(
      panels.map((panel, index) => [panel, index % 2 ? 1 : -1]),
    )
    const media = gsap.matchMedia(scope.current!)
    if (home && !location.hash) {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline()
          .from('.cover h1', {
            scale: 3,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(1.7)',
          })
          .from(
            '.cover .bubble',
            { scale: 0, duration: 0.5, ease: 'back.out(2.5)' },
            0.5,
          )
          .from('.sfx', { scale: 0, stagger: 0.25, ease: 'back.out(3)' }, 0.8)
      })
    }
    const animations = new Set<Animation>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)
          if (!motion.matches) continue
          const direction = directions.get(target) ?? 1
          const animation = target.animate(
            [
              {
                transform:
                  'translateX(' +
                  direction * 90 +
                  'px) rotate(' +
                  direction * 4 +
                  'deg)',
                opacity: 0,
              },
              { transform: 'none', opacity: 1 },
            ],
            { duration: 550, easing: 'cubic-bezier(.2,.8,.35,1.18)' },
          )
          animations.add(animation)
          const forget = () => animations.delete(animation)
          animation.onfinish = forget
          animation.oncancel = forget
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )

    const cancelAnimations = () =>
      animations.forEach((animation) => animation.cancel())
    panels.forEach((panel) => observer.observe(panel))
    motion.addEventListener('change', cancelAnimations)
    return () => {
      media.revert()
      observer.disconnect()
      cancelAnimations()
      motion.removeEventListener('change', cancelAnimations)
    }
  }, [home])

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
