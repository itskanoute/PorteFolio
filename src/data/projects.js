/** Médias dans public/videos/ et public/project-images/ — synchroniser : npm run sync-assets */
const VIDEOS = {
  eSante: 'e-sante.mp4',
  plateformeCours: 'plateforme-cours.mp4',
  medicshop: 'medicshop.mp4',
  recrutementIa: 'recrutement-ia.mp4',
  categorisationIa: 'categorisation-ia.mp4',
  morpion: 'morpion.mp4',
  apphotel: 'apphotel.mp4',
}

const IMAGES = {
  gestionProjet: 'gestion-projet.png',
  jeuPacman: 'jeu-pacman.png',
  dataScraping: 'data-scraping.png',
}

/** Ordre aligné sur l’ancienne page projet.html */
export const PROJECTS = [
  {
    id: 'e-sante',
    title: 'E-Santé — Observance thérapeutique',
    badge: 'Fullstack',
    description:
      'Application web fullstack : gestion des traitements, prises du jour et ordonnances. API sécurisée (JWT), scan d’ordonnance avec OCR exécuté en local — aucun envoi des données patients vers des services externes.',
    tech: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'React', 'Vite'],
    link: 'https://github.com/itskanoute/E-Sante.git',
    videoFile: VIDEOS.eSante,
  },
  {
    id: 'plateforme-cours',
    title: 'Plateforme de cours en ligne',
    badge: 'Web',
    description:
      "Système complet d'inscription et gestion des utilisateurs avec tableau de bord pour suivre les progrès des étudiants.",
    tech: ['HTML', 'CSS', 'PHP', 'MySQL', 'JavaScript'],
    link: 'https://github.com/Kanounou/Plateforme_de_cours_en_ligne.git',
    videoFile: VIDEOS.plateformeCours,
  },
  {
    id: 'gestion-projet',
    title: 'Gestion de projets',
    badge: 'Web',
    description: "Application complète pour l'organisation et la planification des tâches avec intégration GitHub.",
    tech: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'PHP'],
    link: 'https://github.com/Kanounou/Gestion_Projet.git',
    imageFile: IMAGES.gestionProjet,
  },
  {
    id: 'app-hotel',
    title: 'Gestion d’hôtel — Java',
    badge: 'Java',
    description:
      'Application bureau JavaFX pour la gestion opérationnelle d’un hôtel. CRUD chambres, clients et réservations ; filtres et indicateurs de suivi. MySQL et architecture DAO pour un code structuré et maintenable. Maven pour le build et les tests.',
    tech: ['Java', 'JavaFX', 'MySQL', 'Maven', 'JDBC', 'DAO'],
    link: 'https://github.com/itskanoute/AppHotel.git',
    videoFile: VIDEOS.apphotel,
  },
  {
    id: 'jeu-pacman',
    title: 'Jeu type Pacman',
    badge: 'Jeu',
    description: "Développement d'un jeu avec gestion avancée des collisions et animations fluides.",
    tech: ['Allegro4'],
    link: null,
    imageFile: IMAGES.jeuPacman,
  },
  {
    id: 'medicshop',
    title: 'Site e-commerce médical',
    badge: 'Web',
    description: 'Plateforme complète avec gestion de panier et espace administrateur sécurisé.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/Kanounou/M-dicShop.git',
    videoFile: VIDEOS.medicshop,
  },
  {
    id: 'recrutement-ia',
    title: 'Plateforme de recrutement IA',
    badge: 'IA',
    description:
      "Solution intelligente de matching entre talents et recruteurs avec algorithmes d'IA avancés.",
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'API OpenAI'],
    link: 'https://github.com/Kanounou/Mini-Projet-java.git',
    videoFile: VIDEOS.recrutementIa,
  },
  {
    id: 'data-scraping',
    title: 'Data scraping et analyse',
    badge: 'Data',
    description: "Pipeline complet d'extraction, nettoyage et visualisation de données.",
    tech: ['Python', 'MySQL'],
    link: 'https://github.com/Kanounou/Projet_Python.git',
    imageFile: IMAGES.dataScraping,
  },
  {
    id: 'categorisation-ia',
    title: 'Catégorisation automatique',
    badge: 'IA',
    description: 'Système de classification de tickets utilisant NLP et machine learning.',
    tech: ['Python', 'NLP', 'Machine Learning'],
    link: 'https://github.com/FRznck/Asten-Tickets',
    videoFile: VIDEOS.categorisationIa,
  },
  {
    id: 'morpion',
    title: 'Morpion en Python',
    badge: 'Jeu',
    description:
      'Jeu de morpion avec interface graphique Tkinter, IA intégrée (3 niveaux de difficulté), suivi des scores et relance rapide des parties.',
    tech: ['Python', 'Tkinter', 'IA'],
    link: 'https://github.com/Kanounou/Morpion-en-Python.git',
    videoFile: VIDEOS.morpion,
  },
]
