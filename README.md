# Portfolio — Coumba Kanouté (Vite + React)

## Déploiement Netlify

- **Depuis GitHub (recommandé)** : connecter le dépôt dont la racine **est** ce dossier `site`. Laisser **« Base directory » vide** dans Netlify. Commande : `npm ci && npm run build`, dossier de publication : **`dist`** (déjà défini dans `netlify.toml`).
- **Glisser-déposer** : exécuter `npm run build` puis envoyer **uniquement** le contenu du dossier **`dist`** (une vingtaine de fichiers). **Ne pas** glisser tout le dossier `site` : il contient `node_modules` (milliers de fichiers) et n’est pas fait pour être uploadé tel quel.

---

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
