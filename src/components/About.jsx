import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-cyan">About</h2>
      </Reveal>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="text-2xl font-semibold leading-snug text-ink">
            Computer Science graduate from Florida Institute of Technology,
            based in Muscat, Oman.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="text-muted">
            My work spans AI and data science, software development, telecom
            customer experience, technical support, and hardware systems. I've
            built machine learning models for real customer data, automated
            business workflows, competed in robotics at Kennedy Space Center,
            and shipped games in Unity — with freelance PC building as a
            constant since 2013. I care about systems that actually work end to
            end, whether that's a model in production or a rover on a stage.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
