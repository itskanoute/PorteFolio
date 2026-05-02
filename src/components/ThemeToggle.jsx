import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`flex h-9 w-[3.35rem] shrink-0 items-center rounded-full border p-1 shadow-inner transition-all duration-300 hover:scale-[1.02] ${
        isDark
          ? 'justify-end border-sky-500/40 bg-gradient-to-r from-sky-600 to-blue-700 shadow-[0_0_18px_rgba(56,189,248,0.35)]'
          : 'justify-start border-violet-200/80 bg-gradient-to-r from-slate-600 to-slate-700 dark:border-violet-500/30'
      }`}
      aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm shadow-md">{isDark ? '🌙' : '☀️'}</span>
    </button>
  )
}
