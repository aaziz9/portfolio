import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, MOTION_OK } from '../lib/motion'
import { sections, CV_URL } from '../data/content'
import { DownloadIcon } from './Icons'

function useActiveSection() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

export default function Navbar() {
  const active = useActiveSection()
  const bar = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.to(bar.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      })
    })
  })

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper">
      <span ref={bar} aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-red motion-reduce:hidden" />
      <nav aria-label="Primary" className="mx-auto flex max-w-[88rem] items-center gap-6 px-5 py-3 sm:px-8 lg:px-10">
        <a href="#top" className="wide flex shrink-0 items-center gap-2.5 text-[0.95rem] font-bold tracking-tight">
          <span aria-hidden className="block h-3.5 w-3.5 bg-red" />
          Abdulaziz Al Badi
        </a>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {sections.map((s) => {
            const on = active === s.id
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={on ? 'location' : undefined}
                  className={`flex items-baseline gap-1.5 px-2.5 py-1.5 text-sm transition-colors duration-200 ${
                    on ? 'text-ink' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  <span className={`figures text-xs font-semibold ${on ? 'text-red-ink' : ''}`}>{s.n}</span>
                  <span className={on ? 'underline decoration-red decoration-2' : ''}>{s.title}</span>
                </a>
              </li>
            )
          })}
        </ul>

        <a
          href={CV_URL}
          download
          className="ml-auto inline-flex shrink-0 items-center gap-2 bg-red px-4 py-2 text-sm font-semibold text-on-red transition-colors duration-200 hover:bg-red-deep lg:ml-4"
        >
          <DownloadIcon />
          CV <span className="sr-only sm:not-sr-only">(PDF)</span>
        </a>
      </nav>
      <ul aria-label="Sections" className="flex gap-1 overflow-x-auto border-t border-rule px-3 [scrollbar-width:none] lg:hidden">
        {sections.map((s) => {
          const on = active === s.id
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                aria-current={on ? 'location' : undefined}
                className={`flex items-baseline gap-1 px-2 py-2.5 text-[0.82rem] ${on ? 'text-ink' : 'text-ink-soft'}`}
              >
                <span className={`figures text-[0.7rem] font-semibold ${on ? 'text-red-ink' : ''}`}>{s.n}</span>
                <span className={on ? 'underline decoration-red decoration-2 underline-offset-4' : ''}>{s.title}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </header>
  )
}
