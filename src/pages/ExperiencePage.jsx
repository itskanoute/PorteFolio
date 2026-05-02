import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { staggerContainer, staggerItem } from '../motion/stagger'

const timeline = [
  {
    date: 'Juin 2023 – Déc. 2023',
    title: 'Infirmière d’État (IDE)',
    subtitle: 'ASACOLA, Bamako',
    items: ['Premiers soins et perfusions', 'Stocks & traçabilité des médicaments', 'Travail pluridisciplinaire'],
  },
  {
    date: 'Juil. 2024 – Sept. 2024',
    title: 'Employée polyvalente',
    subtitle: null,
    items: ['Accueil & conseil', 'Mise en rayon & stocks', 'Encaissement'],
  },
  {
    date: 'Mai 2025 – Août 2025',
    title: 'Préparatrice de commande',
    subtitle: 'Carrefour',
    items: ['Préparation des commandes', 'Approvisionnements', 'Collaboration équipes vente'],
  },
]

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <FadeIn>
        <h1 className="text-center text-4xl font-bold text-violet-800 dark:text-violet-100">
          Expérience professionnelle
        </h1>
      </FadeIn>
      <motion.div
        className="relative mt-14 border-l-2 border-violet-200 pl-8 dark:border-violet-800"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-30px' }}
      >
        {timeline.map((job, i) => (
          <motion.div key={i} variants={staggerItem} className="relative mb-12 last:mb-0">
            <span className="absolute -left-[calc(2rem+5px)] top-1 h-3 w-3 rounded-full border-2 border-violet-500 bg-white dark:bg-slate-900" />
            <div className="rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-md dark:border-violet-900/50 dark:bg-slate-800/70">
              <p className="text-sm font-semibold text-fuchsia-600 dark:text-fuchsia-400">{job.date}</p>
              <h2 className="mt-1 text-xl font-bold text-violet-900 dark:text-violet-100">{job.title}</h2>
              {job.subtitle && <p className="text-slate-600 dark:text-slate-400">{job.subtitle}</p>}
              <ul className="mt-3 list-inside list-disc space-y-1 text-slate-600 dark:text-slate-300">
                {job.items.map((li, j) => (
                  <li key={j}>{li}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
