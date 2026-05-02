import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { PROJECTS } from '../data/projects'
import FadeIn from '../components/FadeIn'
import { staggerContainer, staggerItem } from '../motion/stagger'

const filters = ['Tous', 'Fullstack', 'Web', 'Java', 'Jeu', 'IA', 'Data']

function ProjectMedia({ project }) {
  const [videoFailed, setVideoFailed] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  const videoUrl = project.videoFile ? `/videos/${encodeURIComponent(project.videoFile)}` : null
  const imageUrl = project.imageFile ? `/project-images/${encodeURIComponent(project.imageFile)}` : null

  if (videoUrl && !videoFailed) {
    return (
      <div className="relative bg-black">
        <video
          className="aspect-video max-h-56 w-full object-contain"
          controls
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
        >
          <source src={videoUrl} type="video/mp4" />
          Votre navigateur ne lit pas la vidéo HTML5.
        </video>
      </div>
    )
  }

  if (imageUrl && !imageFailed) {
    return (
      <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img
          src={imageUrl}
          alt=""
          className="aspect-video max-h-56 w-full object-cover object-top"
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      </div>
    )
  }

  const showMediaHint = (project.videoFile && videoFailed) || (project.imageFile && imageFailed)

  return (
    <div className="flex min-h-44 flex-col items-center justify-center gap-2 bg-gradient-to-br from-violet-100 to-fuchsia-100 px-4 py-6 dark:from-violet-950 dark:to-fuchsia-950/50">
      <i className="fa-solid fa-folder-open text-5xl text-violet-400 dark:text-violet-500" />
      {showMediaHint && (
        <p className="text-center text-xs text-violet-700 dark:text-violet-300">
          Média introuvable. Depuis le dossier <span className="font-mono">site</span>, lancez{' '}
          <span className="font-mono">npm run sync-assets</span>.
        </p>
      )}
    </div>
  )
}

export default function ProjetsPage() {
  const [filter, setFilter] = useState('Tous')

  const list = useMemo(() => {
    if (filter === 'Tous') return PROJECTS
    return PROJECTS.filter((p) => p.badge === filter)
  }, [filter])

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <FadeIn>
        <h1 className="text-center text-4xl font-bold text-violet-800 dark:text-violet-100">Projets</h1>
      </FadeIn>
      <FadeIn delay={0.06}>
        <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 dark:text-slate-400">
          Sélection de réalisations académiques et personnelles.
        </p>
      </FadeIn>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === f
                ? 'bg-gradient-to-r from-fuchsia-500 to-violet-600 text-white shadow-md'
                : 'bg-violet-100/80 text-violet-800 hover:bg-violet-200 dark:bg-violet-900/40 dark:text-violet-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <motion.div
        key={filter}
        className="mt-10 grid gap-8 md:grid-cols-2"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {list.map((p) => (
          <motion.article
            key={p.id}
            variants={staggerItem}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="flex flex-col overflow-hidden rounded-2xl border border-violet-100 bg-white/90 shadow-xl dark:border-violet-900/40 dark:bg-slate-800/70"
          >
            <ProjectMedia project={p} />
            <div className="flex flex-1 flex-col p-6">
              <span className="w-fit rounded-full bg-violet-900/10 px-3 py-0.5 text-xs font-semibold text-violet-700 dark:bg-white/10 dark:text-violet-300">
                {p.badge}
              </span>
              <h2 className="mt-2 text-xl font-bold text-violet-900 dark:text-violet-100">{p.title}</h2>
              <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-fuchsia-50 px-2 py-0.5 text-xs text-fuchsia-800 dark:bg-fuchsia-950/50 dark:text-fuchsia-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 font-semibold text-fuchsia-600 hover:underline dark:text-fuchsia-400"
                >
                  <i className="fa-brands fa-github" /> Code source
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
      {list.length === 0 && (
        <p className="py-12 text-center text-slate-500">Aucun projet dans cette catégorie pour l’instant.</p>
      )}
    </div>
  )
}
