# Portfolio de Racha Troudi

Portfolio étudiant en français, construit avec Astro et TypeScript. Les données éditoriales sont dans `src/data/content.ts`. Les études de cas utilisent un gabarit commun et les commandes du terminal sont exécutées uniquement dans le navigateur.

## Vérification locale

Avec Node.js 22 et npm :

```sh
npm ci
npm run check
npm run build
npm run preview
```

## Prévisualisation et mise en ligne

La branche `refonte-portfolio` contient la refonte à relire. Le workflow compile et vérifie cette branche. La mise en ligne se fait depuis `main` via GitHub Pages et exige la variable de dépôt `PUBLISH_PAGES=true`. Le site est conçu pour la racine de `https://racha-troudi.github.io`.

Le brouillon du README de profil figure dans `docs/profil-github.md`. Les dépôts de projets universitaires sont privés.
