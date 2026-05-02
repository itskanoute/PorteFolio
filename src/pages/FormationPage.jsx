import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'
import { staggerContainer, staggerItem } from '../motion/stagger'

const certificates = [
  {
    src: '/certificates/datascientest-ia-genai-prompt-n1.png',
    title: 'Datascientest — IA générative & prompting (niveau 1)',
    alt: 'Attestation Datascientest IA générative et prompting niveau 1',
  },
  {
    src: '/certificates/techaway-python-data-science.png',
    title: 'Techaway — Python & data science',
    alt: 'Certificat Techaway Python et data science',
  },
  {
    src: '/certificates/liora-techaway-nocode-niv2.png',
    title: 'Techaway / Liora — No-code (niveau 2)',
    alt: 'Certificat Techaway Liora no-code niveau 2',
  },
  {
    src: '/certificates/shifts-geopolitique-technologies.png',
    title: 'Shifts — Géopolitique & technologies',
    alt: 'Certificat Shifts géopolitique et technologies',
  },
]

const items = [
  {
    icon: 'fa-graduation-cap',
    title: 'École Centrale d’Électronique',
    period: '2024–2026',
    points: [
      'Python, C, C++, JavaScript, PHP',
      'Web : HTML, CSS, Vue.js',
      'SQL, MySQL, AWS',
      'Réseaux, Linux & Windows',
    ],
  },
  {
    icon: 'fa-certificate',
    title: 'Datascientest',
    period: '2024',
    points: ['Certification Python niveau 1 — Data Analyst'],
  },
  {
    icon: 'fa-university',
    title: 'Université de Bamako',
    period: '2022–2023',
    points: ['Licence Sciences et Techniques Infirmières', 'Soins, gestion des patients, premiers secours'],
  },
  {
    icon: 'fa-medal',
    title: 'Challenge Innovation 2025',
    period: 'Jan. 2025',
    points: ['Région Île-de-France'],
  },
]

export default function FormationPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <FadeIn>
        <h1 className="text-center text-4xl font-bold text-violet-800 dark:text-violet-100">Formation</h1>
      </FadeIn>
      <FadeIn delay={0.06}>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 dark:text-slate-400">
          Bachelor Concepteur Développeur d’Applications — ECE Paris
        </p>
      </FadeIn>
      <motion.div
        className="mt-12 space-y-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {items.map((item, i) => (
          <motion.article
            key={i}
            variants={staggerItem}
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            className="rounded-2xl border border-violet-100 bg-white/80 p-6 shadow-lg dark:border-violet-900/40 dark:bg-slate-800/60"
          >
            <div className="flex flex-wrap items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 text-white">
                <i className={`fa-solid ${item.icon} text-xl`} />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-semibold text-violet-900 dark:text-violet-100">{item.title}</h2>
                <p className="mt-1 text-sm font-medium text-fuchsia-600 dark:text-fuchsia-400">{item.period}</p>
                <ul className="mt-3 list-inside list-disc space-y-1 text-slate-600 dark:text-slate-300">
                  {item.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>

      <FadeIn delay={0.1}>
        <h2 className="mt-16 text-center text-2xl font-bold text-violet-800 dark:text-violet-100">
          Certifications
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-600 dark:text-slate-400">
          Cliquez sur une attestation pour l’ouvrir en grand.
        </p>
      </FadeIn>

      <motion.ul
        className="mt-8 grid gap-6 sm:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-40px' }}
      >
        {certificates.map((c) => (
          <motion.li key={c.src} variants={staggerItem}>
            <a
              href={c.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden rounded-2xl border border-violet-100 bg-white/80 shadow-lg transition hover:border-fuchsia-300 hover:shadow-xl dark:border-violet-900/40 dark:bg-slate-800/60 dark:hover:border-fuchsia-500/40"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-900/80">
                <img
                  src={c.src}
                  alt={c.alt}
                  className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <p className="border-t border-violet-100/80 px-4 py-3 text-center text-sm font-medium text-violet-900 dark:border-violet-800/50 dark:text-violet-100">
                {c.title}
              </p>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}
