import { motion } from 'framer-motion'
import { skillGroups } from '../data/skills'
import Reveal from './Reveal'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
}

const tag = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <h2 className="text-sm font-medium uppercase tracking-[0.3em] text-cyan">Skills</h2>
      </Reveal>

      <div className="mt-8 grid gap-8 md:grid-cols-3">
        {skillGroups.map((group, groupIndex) => (
          <Reveal key={group.category} delay={groupIndex * 0.1}>
            <h3 className="text-sm font-medium text-ink">{group.category}</h3>
            <motion.ul
              className="mt-4 flex flex-wrap gap-2"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              {group.items.map((item) => (
                <motion.li
                  key={item}
                  variants={tag}
                  className="rounded-full border border-white/10 bg-surface px-3 py-1 text-xs text-muted"
                >
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
