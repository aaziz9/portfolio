import { useRef } from 'react'
import { sections } from '../data/content'
import { gsap, useGSAP, MOTION_OK } from '../lib/motion'

export default function Section({ id, aside, lift, children }) {
  const s = sections.find((x) => x.id === id)
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from('.section-rule', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.3,
        scrollTrigger: { trigger: root.current, start: 'top 88%', once: true },
      })
      gsap.from('.section-num', {
        yPercent: 100,
        duration: 0.9,
        delay: 0.15,
        scrollTrigger: { trigger: root.current, start: 'top 88%', once: true },
      })
    })
  }, { scope: root })

  return (
    <section
      ref={root}
      id={id}
      aria-labelledby={`${id}-h`}
      className={`relative z-10 bg-paper ${lift ? 'shadow-[0_-24px_48px_-24px_rgb(20_4_0/0.55)]' : ''}`}
    >
      <span aria-hidden className="section-rule absolute inset-x-0 top-0 h-0.5 bg-ink" />
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-x-8 px-5 pt-8 pb-14 sm:px-8 sm:pt-10 sm:pb-20 lg:grid-cols-12 lg:px-10 lg:pt-12 lg:pb-28">
        <header className="mb-7 sm:mb-10 lg:col-span-3 lg:mb-0">
          <h2 id={`${id}-h`} className="wide flex items-baseline gap-3 text-[1.75rem] leading-none font-bold tracking-tight lg:sticky lg:top-24">
            <span className="inline-block overflow-hidden pb-0.5">
              <span className="section-num figures inline-block text-red-ink">{s.n}</span>
            </span>
            {s.title}
          </h2>
          {aside && <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-ink-soft lg:sticky lg:top-36">{aside}</p>}
        </header>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  )
}
