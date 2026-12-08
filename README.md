# Portfolio de Racha Troudi

Portfolio étudiant en français, construit avec Astro et TypeScript. Les fiches décrivent trois projets universitaires et utilisent des illustrations CSS originales.

## Prévisualisation

Avec Node.js 22 et npm :

```sh
npm ci
npm run dev
npm run check
npm run build
```

## GitHub Pages

Le workflow vérifie et construit le site. Après accord de publication, utiliser le dépôt `racha-troudi/racha-troudi.github.io`, sélectionner GitHub Actions comme source de GitHub Pages et activer la variable de dépôt `PUBLISH_PAGES=true`. Le site sera alors redéployé sur chaque mise à jour de `main`.

Les descriptions sont éditables dans `src/projects.ts`. Les dépôts des projets universitaires peuvent rester privés.
