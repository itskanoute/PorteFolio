import { motion } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/skills'
import FadeIn from '../components/FadeIn'
import { staggerContainer, staggerItem } from '../motion/stagger'

export default function CompetencesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <FadeIn>
        <h1 className="text-center text-4xl font-bold text-violet-800 dark:text-violet-100">Compétences</h1>
      </FadeIn>
      <FadeIn delay={0.06}>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 dark:text-slate-400">
          Stack technique complète — front, back, mobile, données et outils de conception.
        </p>
      </FadeIn>
      <motion.div
        className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {SKILL_CATEGORIES.map((cat) => (
          <motion.article
            key={cat.id}
            variants={staggerItem}
            whileHover={{ y: -5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 26 }}
            className="group rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-lg transition hover:shadow-xl dark:border-violet-900/40 dark:bg-slate-800/70"
          >
            <div
              className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${cat.color} text-white shadow-lg`}
            >
              <i className={`fa-solid ${cat.icon} text-lg`} />
            </div>
            <h2 className="text-lg font-bold text-violet-900 dark:text-violet-100">{cat.title}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {cat.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full bg-violet-50 px-3 py-1 text-sm font-medium text-violet-800 dark:bg-violet-950/80 dark:text-violet-200"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>
    </div>
  )
}
