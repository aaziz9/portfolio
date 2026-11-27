import { CV_URL, EMAIL, spec } from '../data/content'
import { DownloadIcon } from './Icons'
import SurveyPlate from './SurveyPlate'

export default function Cover() {
  return (
    <section id="top" aria-label="Introduction" className="on-red bg-red text-on-red">
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-x-8 px-5 pt-14 sm:px-8 lg:min-h-[calc(100svh-3.6rem)] lg:grid-cols-12 lg:grid-rows-[1fr_auto] lg:px-10 lg:pt-16">
        <div className="flex flex-col justify-center lg:col-span-7">
          <h1 className="display text-[clamp(3.4rem,10.5vw,6rem)]">
            Abdulaziz
            <br />
            Al Badi
          </h1>
          <p className="mt-8 max-w-[34ch] text-xl leading-snug font-medium sm:text-2xl">
            Data engineer at Omantel. I build the pipelines that move telecom data, and the AI tools that put it to work.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={CV_URL}
              download
              className="inline-flex items-center gap-2.5 bg-on-red px-6 py-3.5 text-base font-semibold text-red-ink shadow-[0_6px_18px_-8px_rgb(80_10_0/0.55)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-10px_rgb(80_10_0/0.6)]"
            >
              <DownloadIcon />
              Download CV
            </a>
            <a href={`mailto:${EMAIL}`} className="text-base font-semibold underline decoration-on-red/60 hover:decoration-on-red">
              {EMAIL}
            </a>
          </div>
        </div>

        <figure className="mt-14 lg:col-span-5 lg:mt-0 lg:self-center">
          <SurveyPlate />
          <figcaption className="mt-3 text-sm">
            <span className="font-bold">Fig. 0</span> Synthetic lunar survey with rover route, after NASA Lunabotics.
          </figcaption>
        </figure>

        <dl className="mt-14 grid grid-cols-1 border-t border-on-red sm:grid-cols-2 lg:col-span-12 lg:mt-12 lg:grid-cols-4">
          {spec.map((s, i) => (
            <div
              key={s.label}
              className={`py-5 sm:pr-6 ${i > 0 ? 'border-t border-on-red/50 sm:border-t-0' : ''} ${i % 2 ? 'sm:border-l sm:border-on-red/50 sm:pl-6' : ''} ${i > 1 ? 'sm:border-t sm:border-on-red/50 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:border-on-red/50 lg:pl-6' : ''}`}
            >
              <dt className="label">{s.label}</dt>
              <dd className="mt-1.5 text-[0.98rem] leading-snug font-medium">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
