import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto bg-gradient-to-r from-violet-700 via-fuchsia-600 to-violet-800 px-4 py-12 text-center text-white">
      <div className="mx-auto max-w-4xl">
        <h3 className="text-xl font-semibold">Coumba Kanouté</h3>
        <p className="mt-1 text-sm text-white/90">Bachelor CDA — ECE Paris • Développement web, mobile et full stack</p>
        <div className="mt-6 flex justify-center gap-6">
          <a
            href="https://www.linkedin.com/in/coumba-kanout%C3%A9/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 transition hover:bg-white hover:text-violet-700"
            aria-label="LinkedIn"
          >
            <i className="fa-brands fa-linkedin-in text-xl" />
          </a>
          <a
            href="https://github.com/Kanounou/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15 transition hover:bg-white hover:text-violet-700"
            aria-label="GitHub"
          >
            <i className="fa-brands fa-github text-xl" />
          </a>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
          <Link to="/" className="hover:underline">
            Accueil
          </Link>
          <Link to="/#about" className="hover:underline">
            À propos
          </Link>
          <Link to="/formation" className="hover:underline">
            Formation
          </Link>
          <Link to="/experience" className="hover:underline">
            Expérience
          </Link>
          <Link to="/competences" className="hover:underline">
            Compétences
          </Link>
          <Link to="/projets" className="hover:underline">
            Projets
          </Link>
          <Link to="/contact" className="hover:underline">
            Contact
          </Link>
        </div>
        <p className="mt-8 text-sm text-white/70">© {new Date().getFullYear()} Coumba Kanouté</p>
      </div>
    </footer>
  )
}
