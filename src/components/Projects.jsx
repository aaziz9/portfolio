import { useState } from 'react'
import { projects, lunabotics, game } from '../data/content'
import { ArrowIcon } from './Icons'
import { EmailPlate, RocPlate, PipelinePlate, RoverPlate, GridPlate } from './Plates'
import Section from './Section'
import More from './More'

const plates = { email: EmailPlate, roc: RocPlate, pipeline: PipelinePlate }

function Plate({ n, caption, children, className = '' }) {
  return (
    <figure className={className}>
      <div className="relative border border-ink bg-paper p-4 sm:p-6">
        <span aria-hidden className="absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-red" />
        <span aria-hidden className="absolute -right-px -bottom-px h-3 w-3 border-r-2 border-b-2 border-red" />
        {children}
      </div>
      <figcaption className="mt-2.5 text-sm leading-snug text-ink-soft">
        <span className="figures font-bold text-ink">Fig. {n}</span> {caption}
      </figcaption>
    </figure>
  )
}

function Heading({ n, title, context, award }) {
  return (
    <header>
      <h3 className="wide flex items-baseline gap-3 text-2xl font-bold tracking-tight sm:text-[1.75rem]">
        <span className="figures text-base text-red-ink">{n}</span>
        {title}
      </h3>
      <p className="mt-1.5 text-base text-ink-soft">{context}</p>
      {award && (
        <p className="mt-3 inline-flex items-center gap-2 border border-red px-2.5 py-1 text-sm font-semibold text-red-ink">
          <span aria-hidden className="h-1.5 w-1.5 bg-red" />
          {award}
        </p>
      )}
    </header>
  )
}

function Stack({ items }) {
  return (
    <p className="mt-5 text-sm leading-relaxed">
      <span className="label mr-2 text-ink-soft">Stack</span>
      {items.join(' · ')}
    </p>
  )
}

function CaseStudy({ p }) {
  const [open, setOpen] = useState(false)
  const key = p.rows.find((r) => r.k === 'Result') ?? p.rows[0]
  const hide = open ? 'grid' : 'hidden md:grid'
  return (
    <>
      <dl id={`${p.id}-detail`} className="mt-5 space-y-4 md:mt-6">
        {p.rows.map((r) => (
          <div key={r.k} className={`grid-cols-[6.5rem_1fr] gap-x-4 ${r === key ? 'grid' : hide}`}>
            <dt className="label pt-1 text-ink-soft">{r.k}</dt>
            <dd className="max-w-[60ch] leading-relaxed">{r.v}</dd>
          </div>
        ))}
      </dl>
      <div className={open ? '' : 'hidden md:block'}>
        <Stack items={p.stack} />
      </div>
      <More open={open} onToggle={() => setOpen(!open)} controls={`${p.id}-detail`} more="Read the case study" less="Hide details" className="md:hidden" />
    </>
  )
}

export default function Projects() {
  return (
    <Section id="projects" aside="Work at Omantel and on my own time, then the robotics and game work that came before.">
      <div className="space-y-14 md:space-y-20">
        {projects.map((p) => {
          const P = plates[p.plate]
          return (
            <article key={p.id} className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-9 md:gap-y-8">
              <div className="md:col-span-5">
                <Heading {...p} />
                <CaseStudy p={p} />
                {p.repo && (
                  <a href={p.repo} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-red-ink underline decoration-red/40 hover:decoration-red">
                    Source on GitHub <ArrowIcon />
                  </a>
                )}
              </div>
              <Plate n={p.n} caption={p.caption} className="md:col-span-4 md:pt-1">
                <P />
              </Plate>
            </article>
          )
        })}

        <article className="border-t border-rule pt-12 md:pt-16">
          <div className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-9">
            <div className="md:col-span-5">
              <Heading {...lunabotics} />
            </div>
            <p className="max-w-[52ch] text-lg leading-relaxed md:col-span-4 md:pt-1">{lunabotics.text}</p>
          </div>
          <Plate n={lunabotics.n} caption={lunabotics.caption} className="mt-10">
            <RoverPlate />
          </Plate>
        </article>

        <article className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-9">
          <Plate n={game.n} caption={game.caption} className="md:col-span-4">
            <GridPlate />
          </Plate>
          <div className="md:col-span-5 md:pt-1">
            <Heading {...game} />
            <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">{game.text}</p>
          </div>
        </article>
      </div>
    </Section>
  )
}
