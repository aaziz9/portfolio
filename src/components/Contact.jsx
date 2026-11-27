import { CV_URL, EMAIL, links } from '../data/content'
import { ArrowIcon, DownloadIcon } from './Icons'
import Section from './Section'

export default function Contact() {
  const rows = [
    { k: 'LinkedIn', ...links.linkedin, icon: <ArrowIcon /> },
    { k: 'GitHub', ...links.github, icon: <ArrowIcon /> },
    { k: 'CV', label: 'Abdulaziz_Al_Badi_CV.pdf', href: CV_URL, download: true, icon: <DownloadIcon /> },
  ]
  return (
    <Section id="contact" aside="Based in Muscat, Oman.">
      <p className="max-w-[30ch] text-2xl leading-snug font-medium">
        Hiring for software, data or ML work? Email is the fastest way to reach me.
      </p>
      <a
        href={`mailto:${EMAIL}`}
        className="display mt-8 inline-block text-[clamp(1.6rem,5.2vw,4rem)] break-all text-red-ink underline decoration-2 underline-offset-[0.18em] hover:text-red-deep sm:break-normal"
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
