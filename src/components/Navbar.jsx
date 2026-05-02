import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

const links = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/formation', label: 'Formation' },
  { to: '/experience', label: 'Expérience' },
  { to: '/competences', label: 'Compétences' },
  { to: '/projets', label: 'Projets' },
  { to: '/cv', label: 'CV' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm font-medium transition-all md:text-base ${
      isActive
        ? 'bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white shadow-lg shadow-fuchsia-500/25'
        : 'text-violet-800 hover:bg-violet-100/80 dark:text-violet-100 dark:hover:bg-white/10'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-violet-200/40 bg-white/85 backdrop-blur-md dark:border-violet-900/40 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <NavLink to="/" className="text-xl font-bold tracking-tight">
          <span className="text-violet-700 dark:text-violet-300">C</span>
          <span className="bg-gradient-to-r from-fuchsia-500 to-violet-600 bg-clip-text text-transparent">K</span>
        </NavLink>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-lg p-2 text-violet-800 lg:hidden dark:text-violet-200"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="Menu"
          >
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-xl`} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="overflow-hidden border-t border-violet-200/50 bg-white/95 px-4 py-4 dark:border-violet-900/50 dark:bg-slate-900/95 lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="flex flex-col gap-1 overflow-hidden"
              initial="closed"
              animate="open"
              exit="closed"
              variants={{
                open: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
                closed: {},
              }}
            >
              {links.map(({ to, label, end }) => (
                <motion.div
                  key={to}
                  variants={{
                    open: { opacity: 1, x: 0 },
                    closed: { opacity: 0, x: -8 },
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <NavLink to={to} end={end} className={linkClass} onClick={() => setOpen(false)}>
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
