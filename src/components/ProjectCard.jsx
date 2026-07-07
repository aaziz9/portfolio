import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

const visualByType = {
  orbit: lazy(() => import('./visuals/NasaOrbitVisual')),
  grid: lazy(() => import('./visuals/UnityGridVisual')),
  neural: lazy(() => import('./visuals/NeuralVisual')),
}

export default function ProjectCard({ project }) {
  if (project.category === 'business') {
    return (
      <div className="rounded-2xl border border-white/10 bg-surface p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">
          Case Study
        </p>
        <h3 className="mt-2 text-xl font-semibold text-ink">{project.title}</h3>
        <p className="mt-1 text-sm text-cyan">{project.tagline}</p>

        <div className="mt-5 space-y-3 text-sm text-muted">
          <p><span className="font-medium text-ink">Problem — </span>{project.problem}</p>
          <p><span className="font-medium text-ink">Solution — </span>{project.solution}</p>
          <p><span className="font-medium text-ink">Impact — </span>{project.impact}</p>
        </div>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const Visual = visualByType[project.visual]

  return (
    <motion.div
      className="group overflow-hidden rounded-2xl border border-white/10 bg-surface"
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {Visual && (
        <div className="h-40 w-full border-b border-white/10 bg-background/40">
          <Suspense fallback={null}>
            <Visual />
          </Suspense>
        </div>
      )}
      <div className="p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">
          {project.category.replace('-', ' ')}
        </p>
        <h3 className="mt-2 text-xl font-semibold text-ink">{project.title}</h3>
        <p className="mt-1 text-sm text-cyan">{project.tagline}</p>
        <p className="mt-4 text-sm text-muted">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
