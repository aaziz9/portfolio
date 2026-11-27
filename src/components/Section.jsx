import { sections } from '../data/content'

export default function Section({ id, aside, children }) {
  const s = sections.find((x) => x.id === id)
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t-2 border-ink">
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 gap-x-8 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-12 lg:px-10 lg:pt-12 lg:pb-28">
        <header className="mb-10 lg:col-span-3 lg:mb-0">
          <h2 id={`${id}-h`} className="wide flex items-baseline gap-3 text-[1.75rem] leading-none font-bold tracking-tight lg:sticky lg:top-24">
            <span className="figures text-red-ink">{s.n}</span>
            {s.title}
          </h2>
          {aside && <p className="mt-4 max-w-[26ch] text-sm leading-relaxed text-ink-soft lg:sticky lg:top-36">{aside}</p>}
        </header>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  )
}
