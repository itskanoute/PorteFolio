/**
 * Copie vidéos et captures depuis PORTEFOLIO vers public/ (noms courts).
 * Usage (depuis site/) : npm run sync-assets
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const siteRoot = join(__dirname, '..')
const portfolioRoot = join(siteRoot, '..')
const videosDest = join(siteRoot, 'public', 'videos')
const imagesDest = join(siteRoot, 'public', 'project-images')
const imageSrcDir = join(portfolioRoot, 'image')

const videoMappings = [
  { dest: 'e-sante.mp4', match: (n) => n.includes('014617') && n.endsWith('.mp4') },
  { dest: 'plateforme-cours.mp4', match: (n) => n === 'Enregistrement 2025-06-25 205644.mp4' },
  { dest: 'medicshop.mp4', match: (n) => n === '20250701-2135-29.3655940.mp4' },
  { dest: 'recrutement-ia.mp4', match: (n) => n === 'video de presentation.mp4' },
  { dest: 'categorisation-ia.mp4', match: (n) => n.includes('génération') && n.includes('support') && n.endsWith('.mp4') },
  {
    dest: 'morpion.mp4',
    match: (n) => n.includes('Clipchamp') && n.endsWith('.mp4'),
  },
  {
    dest: 'apphotel.mp4',
    match: (n) => n === '20260408-0001-22.3754032.mp4' || (n.includes('20260408') && n.includes('3754032')),
  },
]

const imageMappings = [
  { dest: 'gestion-projet.png', match: (n) => n.includes('2025-05-10') && n.includes('202350') },
  { dest: 'jeu-pacman.png', match: (n) => n.includes('2025-03-04') && n.includes('161957') },
  { dest: 'data-scraping.png', match: (n) => n.includes('000630') },
]

function syncSection({ label, srcDir, destDir, mappings, requireDir }) {
  mkdirSync(destDir, { recursive: true })
  let files = []
  try {
    files = readdirSync(srcDir)
  } catch {
    if (requireDir) {
      console.warn('Dossier introuvable :', srcDir)
    }
    return
  }
  for (const { dest, match } of mappings) {
    const name = files.find(match)
    if (!name) {
      console.warn(`[${label}] Absent :`, dest)
      continue
    }
    const from = join(srcDir, name)
    const to = join(destDir, dest)
    if (!existsSync(from)) continue
    copyFileSync(from, to)
    console.log(`[${label}]`, dest, '<-', name)
  }
}

syncSection({
  label: 'vidéos',
  srcDir: portfolioRoot,
  destDir: videosDest,
  mappings: videoMappings,
  requireDir: true,
})

syncSection({
  label: 'images',
  srcDir: imageSrcDir,
  destDir: imagesDest,
  mappings: imageMappings,
  requireDir: false,
})
