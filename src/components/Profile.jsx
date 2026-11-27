import { record } from '../data/content'
import Section from './Section'

export default function Profile() {
  return (
    <Section id="profile">
      <p className="max-w-[40ch] text-[clamp(1.45rem,2.6vw,2.15rem)] leading-[1.22] font-medium tracking-[-0.015em]">
        I work on ETL, the enterprise data warehouse and generative-AI projects at Omantel.
        Before Copilot was everywhere, I built an AI email assistant for Key Account Managers
        that <span className="text-red-ink">took 1st place</span> in the GenZ program. Before that,
        I led programming for a NASA Lunabotics robot that <span className="text-red-ink">placed 10th worldwide</span>.
      </p>
      <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-ink-soft">
        Computer Science graduate of Florida Institute of Technology, based in Muscat.
        Looking for software development, data engineering and machine learning roles.
      </p>

      <table className="figures mt-14 w-full max-w-4xl border-collapse text-left">
        <caption className="label mb-3 text-left text-ink-soft">Record</caption>
        <tbody>
          {record.map((r) => (
            <tr key={r.what} className="border-t border-rule last:border-b">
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
