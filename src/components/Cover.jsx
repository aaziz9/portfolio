import { useRef } from 'react'
import { CV_URL, EMAIL, spec } from '../data/content'
import { gsap, SplitText, useGSAP, MOTION_OK } from '../lib/motion'
import { DownloadIcon } from './Icons'
import SurveyPlate from './SurveyPlate'

export default function Cover() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add(MOTION_OK, () => {
      const intro = gsap.timeline({ defaults: { duration: 1.1 } })
      SplitText.create('.cover-name', {
        type: 'lines,words,chars',
        mask: 'lines',
        autoSplit: true,
        onSplit: (split) => gsap.from(split.chars, { yPercent: 108, stagger: 0.028, duration: 1.1 }),
      })
      intro
        .from('.cover-lead', { autoAlpha: 0, y: 18 }, 0.35)
        .from('.cover-cta', { autoAlpha: 0, y: 18 }, 0.45)
        .from('.cover-rule', { scaleX: 0, transformOrigin: 'left center', duration: 1.4 }, 0.5)
        .from('.cover-cell', { autoAlpha: 0, y: 10, stagger: 0.07, duration: 0.8 }, 0.7)

      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: 'bottom bottom',
          end: '+=100%',
          pin: true,
          pinSpacing: false,
          scrub: true,
        },
      })
        .to('.cover-inner', { scale: 0.9, yPercent: -6, ease: 'none' }, 0)
        .to('.cover-shade', { opacity: 0.55, ease: 'none' }, 0)
    })
  }, { scope: root })

  return (
    <section ref={root} id="top" aria-label="Introduction" className="on-red relative overflow-hidden bg-red text-on-red">
      <div aria-hidden className="cover-shade pointer-events-none absolute inset-0 z-10 bg-[#2a0904] opacity-0" />
      <div className="cover-inner mx-auto grid max-w-[88rem] grid-cols-1 gap-x-8 px-5 pt-10 sm:px-8 sm:pt-14 lg:min-h-[calc(100svh-3.6rem)] lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:px-10 lg:pt-16">
        <div className="flex flex-col justify-center lg:col-span-7">
          <h1 className="cover-name display text-[clamp(3.4rem,10.5vw,6rem)] lg:text-[clamp(4rem,9vw,6rem)]">
            Abdulaziz
            <br />
            Al Badi
          </h1>
          <p className="cover-lead mt-8 max-w-[34ch] text-xl leading-snug font-medium sm:text-2xl">
            Data engineer at Omantel. I build the pipelines that move telecom data, and the AI tools that put it to work.
          </p>
          <div className="cover-cta mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={CV_URL}
              download
              className="group inline-flex items-center gap-2.5 bg-on-red px-6 py-3.5 text-base font-semibold text-red-ink shadow-[0_6px_18px_-8px_rgb(80_10_0/0.55)] transition-shadow duration-300 ease-out hover:shadow-[0_12px_26px_-10px_rgb(80_10_0/0.7)]"
            >
              <DownloadIcon className="transition-transform duration-300 ease-out group-hover:translate-y-0.5" />
              Download CV
            </a>
            <a href={`mailto:${EMAIL}`} className="text-base font-semibold underline decoration-on-red/60 hover:decoration-on-red">
              {EMAIL}
            </a>
          </div>
        </div>

        <figure className="mt-14 hidden sm:block lg:col-span-5 lg:mt-0 lg:self-center">
          <SurveyPlate />
          <figcaption className="mt-3 text-sm">
            <span className="font-bold">Fig. 0</span> Synthetic lunar survey with rover route, after NASA Lunabotics.
          </figcaption>
        </figure>

        <dl className="relative mt-12 grid grid-cols-2 lg:col-span-12 lg:mt-12 lg:grid-cols-4">
          <span aria-hidden className="cover-rule absolute inset-x-0 top-0 h-px bg-on-red" />
          {spec.map((s, i) => (
            <div
              key={s.label}
              className={`cover-cell py-4 pr-4 sm:py-5 sm:pr-6 ${i % 2 ? 'border-l border-on-red/50 pl-4 sm:pl-6' : ''} ${i > 1 ? 'border-t border-on-red/50 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:border-on-red/50 lg:pl-6' : ''}`}
            >
              <dt className="label">{s.label}</dt>
              <dd className="mt-1.5 text-[0.9rem] leading-snug font-medium sm:text-[0.98rem]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
