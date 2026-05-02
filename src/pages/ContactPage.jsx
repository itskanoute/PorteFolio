import { motion } from 'framer-motion'
import FadeIn from '../components/FadeIn'

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-14">
      <FadeIn>
        <h1 className="text-center text-4xl font-bold text-violet-800 dark:text-violet-100">Contact</h1>
      </FadeIn>
      <FadeIn delay={0.06}>
        <p className="mt-3 text-center text-slate-600 dark:text-slate-400">
          Projet, collaboration ou question ? Je serais ravie d’échanger.
        </p>
      </FadeIn>

      <FadeIn delay={0.1}>
        <motion.div
          className="mt-10 space-y-4 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-xl dark:border-violet-900/40 dark:bg-slate-800/70"
          whileHover={{ boxShadow: '0 20px 40px -12px rgba(139, 92, 246, 0.2)' }}
          transition={{ duration: 0.25 }}
        >
        <a
          href="mailto:kanoutecoumba00@gmail.com"
          className="flex items-center gap-4 rounded-xl border border-violet-100 p-4 transition hover:bg-violet-50 dark:border-violet-800 dark:hover:bg-white/5"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-950 dark:text-fuchsia-400">
            <i className="fa-solid fa-envelope" />
          </span>
          <div>
            <p className="text-xs font-medium text-fuchsia-600 dark:text-fuchsia-400">Email</p>
            <p className="font-semibold text-violet-900 dark:text-violet-100">kanoutecoumba00@gmail.com</p>
          </div>
        </a>
        <a
          href="tel:+33615420046"
          className="flex items-center gap-4 rounded-xl border border-violet-100 p-4 transition hover:bg-violet-50 dark:border-violet-800 dark:hover:bg-white/5"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-950 dark:text-fuchsia-400">
            <i className="fa-solid fa-phone" />
          </span>
          <div>
            <p className="text-xs font-medium text-fuchsia-600 dark:text-fuchsia-400">Téléphone</p>
            <p className="font-semibold text-violet-900 dark:text-violet-100">06 15 42 00 46</p>
          </div>
        </a>
        <a
          href="https://www.linkedin.com/in/coumba-kanout%C3%A9/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-xl border border-violet-100 p-4 transition hover:bg-violet-50 dark:border-violet-800 dark:hover:bg-white/5"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-950 dark:text-fuchsia-400">
            <i className="fa-brands fa-linkedin-in" />
          </span>
          <div>
            <p className="text-xs font-medium text-fuchsia-600 dark:text-fuchsia-400">LinkedIn</p>
            <p className="font-semibold text-violet-900 dark:text-violet-100">Profil LinkedIn</p>
          </div>
        </a>
        </motion.div>
      </FadeIn>

      <FadeIn delay={0.14}>
        <form
        action="https://formspree.io/f/meoezlqj"
        method="POST"
        className="mt-10 space-y-4 rounded-2xl border border-violet-100 bg-white/90 p-6 shadow-xl dark:border-violet-900/40 dark:bg-slate-800/70"
      >
        <input type="hidden" name="_subject" value="Message portfolio React" />
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            name="name"
            required
            placeholder="Nom"
            className="rounded-xl border border-violet-200 bg-white px-4 py-3 text-slate-800 outline-none focus:border-fuchsia-500 dark:border-violet-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Email"
            className="rounded-xl border border-violet-200 bg-white px-4 py-3 text-slate-800 outline-none focus:border-fuchsia-500 dark:border-violet-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>
        <input
          name="subject"
          required
          placeholder="Sujet"
          className="w-full rounded-xl border border-violet-200 bg-white px-4 py-3 text-slate-800 outline-none focus:border-fuchsia-500 dark:border-violet-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Votre message"
          className="w-full rounded-xl border border-violet-200 bg-white px-4 py-3 text-slate-800 outline-none focus:border-fuchsia-500 dark:border-violet-700 dark:bg-slate-900 dark:text-slate-100"
        />
        <button
          type="submit"
          className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-600 py-3 font-semibold text-white shadow-lg transition hover:opacity-95"
        >
          Envoyer
        </button>
        </form>
      </FadeIn>
    </div>
  )
}
