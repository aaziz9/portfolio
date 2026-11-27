import { skills, education } from '../data/content'
import Section from './Section'

export function Skills() {
  return (
    <Section id="skills">
      <dl className="max-w-5xl">
        {skills.map((s) => (
          <div key={s.k} className="grid grid-cols-1 gap-x-8 gap-y-2 border-t border-rule py-5 last:border-b sm:grid-cols-[13rem_1fr]">
            <dt className="wide font-bold">{s.k}</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1.5 text-lg">
              {s.v.map((item) => <span key={item}>{item}</span>)}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function Education() {
  const e = education
  return (
    <Section id="education">
      <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-9">
        <div className="md:col-span-5">
          <h3 className="wide text-2xl font-bold tracking-tight sm:text-[1.75rem]">{e.degree}</h3>
          <p className="mt-1.5 text-lg">
            {e.school} <span className="figures text-ink-soft">· {e.year}</span>
          </p>
          <p className="label mt-8 text-ink-soft">Relevant coursework</p>
          <p className="mt-2 max-w-[56ch] leading-relaxed">{e.coursework.join(' · ')}</p>
        </div>
        <div className="md:col-span-4">
          <table className="figures w-full border-collapse text-left">
            <caption className="label mb-3 text-left text-ink-soft">Courses and certificates</caption>
            <tbody>
              {e.courses.map((c) => (
                <tr key={c.name} className="border-t border-rule last:border-b">
                  <td className="py-3 pr-4 leading-snug">{c.name}</td>
                  <td className="py-3 text-right align-top text-ink-soft">{c.year}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}
