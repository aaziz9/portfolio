import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'

const HeroOrbit = lazy(() => import('./visuals/HeroOrbit'))

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(77,166,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(77,166,255,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
        }}
      />

      <Suspense fallback={null}>
        <HeroOrbit />
      </Suspense>

      <motion.div
        className="pointer-events-none absolute -z-10 h-[420px] w-[420px] rounded-full bg-violet/20 blur-3xl"
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center"
      >
        <motion.p variants={item} className="text-sm uppercase tracking-[0.3em] text-muted">
          Computer Scientist
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-ink md:text-6xl"
        >
          Building intelligent systems,{' '}
          <span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">
            interactive worlds
          </span>
          , and automation tools.
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-2xl text-lg text-muted">
          Computer scientist focused on AI/data, software development,
          robotics-inspired systems, and game-driven interactive experiences.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex gap-4">
          <a
            href="#projects"
            className="rounded-full bg-cyan px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-105"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-cyan/50"
          >
            Contact
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
