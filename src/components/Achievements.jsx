import { achievements } from '../data/achievements'
import Reveal from './Reveal'

export default function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-cyan">
          Achievements
        </h2>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {achievements.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.08}>
            <div className="rounded-2xl border border-white/10 bg-surface p-6">
              <h3 className="font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
