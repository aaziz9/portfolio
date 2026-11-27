import { useRef } from 'react'
import { CV_URL, EMAIL, links } from '../data/content'
import { gsap, SplitText, useGSAP, MOTION_OK } from '../lib/motion'
import { ArrowIcon, DownloadIcon } from './Icons'
import Section from './Section'

export default function Contact() {
  const rows = [
    { k: 'LinkedIn', ...links.linkedin, icon: <ArrowIcon /> },
    { k: 'GitHub', ...links.github, icon: <ArrowIcon /> },
    { k: 'CV', label: 'Abdulaziz_Al_Badi_CV.pdf', href: CV_URL, download: true, icon: <DownloadIcon /> },
  ]
  const mail = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(MOTION_OK, () => {
      SplitText.create(mail.current, {
        type: 'chars',
        mask: 'chars',
        autoSplit: true,
        onSplit: (split) =>
          gsap.from(split.chars, {
            yPercent: 110,
            stagger: 0.018,
            duration: 1,
            scrollTrigger: { trigger: mail.current, start: 'top 85%', once: true },
          }),
      })
    })
  })

  return (
    <Section id="contact" aside="Based in Muscat, Oman.">
      <p className="max-w-[30ch] text-2xl leading-snug font-medium">
        Hiring for software, data or ML work? Email is the fastest way to reach me.
      </p>
      <a
        ref={mail}
        href={`mailto:${EMAIL}`}
        className="display mt-8 inline-block text-[clamp(1.05rem,5.1vw,4rem)] whitespace-nowrap border-b-[3px] border-current pb-1 text-red-ink transition-colors duration-200 hover:text-red-deep"
      >
        {EMAIL}
      </a>

      <ul className="mt-14 max-w-3xl">
        {rows.map((r) => (
          <li key={r.k} className="border-t border-rule last:border-b">
            <a
              href={r.href}
              download={r.download || undefined}
              className="group grid grid-cols-[7rem_1fr_auto] items-center gap-4 py-4 transition-colors hover:bg-paper-deep"
            >
              <span className="label text-ink-soft">{r.k}</span>
              <span className="truncate font-semibold group-hover:underline">{r.label}</span>
              <span className="pr-2 text-red-ink">{r.icon}</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
