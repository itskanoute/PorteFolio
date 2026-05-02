import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'

export default function Home() {
  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 md:flex-row md:items-center md:py-24">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <FadeIn delay={0}>
            <p className="text-lg font-medium text-fuchsia-600 dark:text-fuchsia-400">Bonjour,</p>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Je suis{' '}
              <span className="bg-gradient-to-r from-fuchsia-500 to-violet-600 bg-clip-text text-transparent">
                Coumba Kanouté
              </span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="text-xl text-violet-800 dark:text-violet-200 md:text-2xl">
              3ᵉ année Bachelor CDA — ECE Paris
            </p>
          </FadeIn>
          <FadeIn delay={0.18}>
            <p className="max-w-xl text-slate-600 dark:text-slate-300">
              Étudiante en conception et développement d’applications, passionnée par le web full stack, les APIs et
              les interfaces modernes. Stack principale : PHP, JavaScript, React, MySQL.
            </p>
          </FadeIn>
          <FadeIn delay={0.24}>
            <div className="flex flex-wrap justify-center gap-4 md:justify-start">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/cv"
                  className="inline-block rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 px-8 py-3 font-semibold text-white shadow-lg shadow-fuchsia-500/30"
                >
                  Mon CV
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-block rounded-full border-2 border-violet-600 px-8 py-3 font-semibold text-violet-700 dark:border-violet-400 dark:text-violet-200 dark:hover:bg-white/5"
                >
                  Me contacter
                </Link>
              </motion.div>
            </div>
          </FadeIn>
        </div>
        <motion.div
          className="relative flex flex-1 justify-center"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-fuchsia-400/30 to-violet-500/30 blur-2xl dark:from-fuchsia-500/20 dark:to-violet-600/20" />
          <motion.img
            src="/Mami.jpg"
            alt="Coumba Kanouté"
            className="relative z-10 h-64 w-64 rounded-full border-4 border-white object-cover shadow-2xl dark:border-violet-900/50 md:h-80 md:w-80"
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            onError={(e) => {
              e.target.src =
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
            }}
          />
        </motion.div>
      </section>

      <section id="about" className="scroll-mt-24 bg-white/60 py-16 dark:bg-slate-900/50">
        <div className="mx-auto max-w-6xl px-4">
          <FadeIn>
            <h2 className="text-center text-3xl font-bold text-violet-800 dark:text-violet-200">
              À propos de <span className="text-fuchsia-500">moi</span>
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-center">
            <FadeIn className="space-y-4 text-slate-600 dark:text-slate-300" delay={0.08}>
              <div className="space-y-4">
              <h3 className="text-xl font-semibold text-violet-900 dark:text-violet-100">
                Conceptrice & développeuse d’<span className="text-fuchsia-500">applications</span>
              </h3>
              <p>
                Étudiante en 3ᵉ année Bachelor Concepteur Développeur d’Applications à l’ECE Paris, orientée
                développement web, mobile et logiciel.
              </p>
              <p>
                Compétences en PHP, JavaScript, React, MySQL et développement d’API. J’aime concevoir des interfaces
                soignées (React, Tailwind) et des APIs solides (Node, PHP, Python).
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'Python', 'PHP', 'Flutter'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-800 dark:bg-violet-900/50 dark:text-violet-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.12}>
              <motion.div
                className="overflow-hidden rounded-2xl shadow-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop"
                  alt="Développement"
                  className="h-64 w-full object-cover md:h-80"
                />
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  )
}
