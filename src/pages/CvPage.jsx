import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SKILL_CATEGORIES } from '../data/skills'
import FadeIn from '../components/FadeIn'

export default function CvPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <FadeIn>
        <h1 className="text-center text-4xl font-bold text-violet-800 dark:text-violet-100">CV — Vue synthétique</h1>
      </FadeIn>
      <FadeIn delay={0.06}>
        <p className="mt-3 text-center text-slate-600 dark:text-slate-400">
          Étudiante en Bachelor CDA • Développement web, mobile et full stack
        </p>
      </FadeIn>

      <FadeIn delay={0.08}>
        <motion.section
          className="mt-10 rounded-2xl border border-violet-100 bg-white/90 p-6 dark:border-violet-900/40 dark:bg-slate-800/70"
          whileHover={{ y: -2 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <h2 className="text-xl font-bold text-violet-900 dark:text-violet-100">Profil</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Étudiante en 3ᵉ année Bachelor Concepteur Développeur d’Applications à l’ECE Paris. Compétences en PHP,
            JavaScript, React, MySQL et développement d’API — également à l’aise sur mobile (React, Flutter).
          </p>
        </motion.section>
      </FadeIn>

      <FadeIn delay={0.1}>
        <motion.section
          id="skills-cv"
          className="mt-8 scroll-mt-24 rounded-2xl border border-violet-100 bg-white/90 p-6 dark:border-violet-900/40 dark:bg-slate-800/70"
          whileHover={{ y: -2 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        >
          <h2 className="text-xl font-bold text-violet-900 dark:text-violet-100">Compétences détaillées</h2>
          <div className="mt-4 space-y-4">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <h3 className="font-semibold text-fuchsia-600 dark:text-fuchsia-400">{cat.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{cat.items.join(' · ')}</p>
              </div>
            ))}
          </div>
          <Link
            to="/competences"
            className="mt-4 inline-block text-sm font-semibold text-violet-600 hover:underline dark:text-violet-400"
          >
            Voir la page compétences →
          </Link>
        </motion.section>
      </FadeIn>

      <FadeIn delay={0.12}>
        <motion.section
          className="mt-8 rounded-2xl border border-violet-100 bg-gradient-to-r from-fuchsia-500 to-violet-600 p-6 text-center text-white shadow-xl"
          whileHover={{ scale: 1.01 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
        >
          <h2 className="text-xl font-bold">Contact & projets</h2>
          <p className="mt-2 text-sm text-white/90">Retrouvez mes réalisations et coordonnées sur le site.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link to="/projets" className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-violet-700">
              Projets
            </Link>
            <Link to="/contact" className="rounded-full border-2 border-white px-5 py-2 text-sm font-semibold text-white">
              Contact
            </Link>
          </div>
        </motion.section>
      </FadeIn>
    </div>
  )
}
