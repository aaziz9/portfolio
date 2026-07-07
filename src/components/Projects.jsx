import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-cyan">
          Featured Projects
        </h2>
        <p className="mt-2 max-w-xl text-2xl font-semibold text-ink">
          A mix of space robotics, game development, automation, and applied ML.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.1}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
