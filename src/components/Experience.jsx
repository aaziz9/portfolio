import { experience } from '../data/content'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience">
      <ol>
        {experience.map((job, i) => (
          <li key={job.org} className={`grid grid-cols-1 gap-x-8 gap-y-2 py-8 sm:grid-cols-9 ${i ? 'border-t border-rule' : 'pt-0'}`}>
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
              <ul className="mt-4 max-w-[68ch] space-y-2.5">
                {job.points.map((p) => (
                  <li key={p.slice(0, 24)} className="relative pl-5 leading-relaxed text-ink-soft">
                    <span aria-hidden className="absolute top-[0.62em] left-0 h-1.5 w-1.5 bg-red" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
