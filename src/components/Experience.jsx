import { useRef, useState } from 'react'
import { experience } from '../data/content'
import { gsap, useGSAP, MOTION_OK } from '../lib/motion'
import Section from './Section'
import More from './More'

const SHOWN = 2

function Points({ id, points }) {
  const [open, setOpen] = useState(false)
  const extra = points.length - SHOWN
  return (
    <>
      <ul id={id} className="mt-4 max-w-[68ch] space-y-2.5">
        {points.map((p, k) => (
          <li key={p.slice(0, 24)} className={`relative pl-5 leading-relaxed text-ink-soft ${k >= SHOWN && !open ? 'hidden sm:block' : ''}`}>
            <span aria-hidden className="absolute top-[0.62em] left-0 h-1.5 w-1.5 bg-red" />
            {p}
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <More open={open} onToggle={() => setOpen(!open)} controls={id} more={`${extra} more`} className="sm:hidden" />
      )}
    </>
  )
}

export default function Experience() {
  const list = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      gsap.from('.exp-fill', {
        scaleY: 0,
        ease: 'none',
        scrollTrigger: { trigger: list.current, start: 'top 62%', end: 'bottom 62%', scrub: true },
      })
      gsap.utils.toArray('.exp-item', list.current).forEach((item) => {
        gsap.to(item.querySelector('.exp-node'), {
          backgroundColor: 'var(--color-red)',
          borderColor: 'var(--color-red)',
          scale: 1.5,
          duration: 0.35,
          ease: 'power2.out',
          scrollTrigger: { trigger: item, start: 'top 62%', toggleActions: 'play none none reverse' },
        })
      })
    })
  }, { scope: list })

  return (
    <Section id="experience">
      <ol ref={list} className="relative pl-8 [--exp-pad:1.5rem] sm:pl-10 sm:[--exp-pad:2rem]">
        <span aria-hidden className="absolute top-2 bottom-10 left-[3.5px] w-px bg-rule" />
        <span aria-hidden className="exp-fill absolute top-2 bottom-10 left-[3px] w-0.5 origin-top bg-red" />
        {experience.map((job, i) => (
          <li key={job.org} className={`exp-item relative grid grid-cols-1 gap-x-8 gap-y-2 py-6 sm:grid-cols-9 sm:py-8 ${i ? 'border-t border-rule' : 'pt-0'}`}>
            <span
              aria-hidden
              className="exp-node absolute -left-8 h-2 w-2 border border-ink bg-paper sm:-left-10"
              style={{ top: i ? 'calc(var(--exp-pad) + 0.4rem)' : '0.4rem' }}
            />
            <p className="figures text-sm font-semibold text-ink-soft sm:col-span-2 sm:pt-1.5">
              {job.when}
              {job.where && <span className="block font-normal">{job.where}</span>}
            </p>
            <div className="sm:col-span-7">
              <h3 className="wide text-xl font-bold tracking-tight sm:text-2xl">{job.org}</h3>
              <p className="mt-1 text-base font-medium">
                {job.role}
                {job.unit && <span className="text-ink-soft"> · {job.unit}</span>}
              </p>
              <Points id={`job-${i}`} points={job.points} />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
