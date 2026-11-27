import { useRef } from 'react'
import { record } from '../data/content'
import { gsap, SplitText, useGSAP, MOTION_OK } from '../lib/motion'
import Section from './Section'

export default function Profile() {
  const lead = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      SplitText.create(lead.current, {
        type: 'words',
        autoSplit: true,
        onSplit: (split) =>
          gsap.from(split.words, {
            opacity: 0.14,
            stagger: 0.1,
            ease: 'none',
            scrollTrigger: { trigger: lead.current, start: 'top 82%', end: 'bottom 52%', scrub: true },
          }),
      })
      gsap.from('.record-row', {
        autoAlpha: 0,
        x: -14,
        stagger: 0.08,
        duration: 0.8,
        scrollTrigger: { trigger: '.record-row', start: 'top 90%', once: true },
      })
    })
  })

  return (
    <Section id="profile" lift>
      <p ref={lead} className="max-w-[40ch] text-[clamp(1.3rem,2.6vw,2.15rem)] leading-[1.22] font-medium tracking-[-0.015em]">
        I work on ETL, the enterprise data warehouse and generative-AI projects at Omantel.
        Before Copilot was everywhere, I built an AI email assistant for Key Account Managers
        that <span className="text-red-ink">took 1st place</span> in the GenZ program. Before that,
        I led programming for a NASA Lunabotics robot that <span className="text-red-ink">placed 10th worldwide</span>.
      </p>
      <p className="mt-6 max-w-[62ch] text-base sm:mt-8 sm:text-lg leading-relaxed text-ink-soft">
        Computer Science graduate of Florida Institute of Technology, based in Muscat.
        Looking for software development, data engineering and machine learning roles.
      </p>

      <table className="figures mt-10 w-full max-w-4xl sm:mt-14 border-collapse text-left">
        <caption className="label mb-3 text-left text-ink-soft">Record</caption>
        <tbody>
          {record.map((r) => (
            <tr key={r.what} className="record-row border-t border-rule last:border-b">
              <th scope="row" className="wide w-[34%] py-3.5 pr-4 align-top text-base font-bold text-red-ink sm:text-lg">{r.mark}</th>
              <td className="py-3.5 pr-4 align-top text-base">{r.what}</td>
              <td className="py-3.5 text-right align-top text-base text-ink-soft">{r.when}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
