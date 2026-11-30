# Portfolio — Méshak Ahoka

Portfolio public de Méshak Ahoka : développement cloud et full-stack, Odoo, Docker, CI/CD, systèmes et réseaux.

## Contenu

- Sélection de projets GitHub représentatifs
- Archive complète des dépôts publics, régénérée pendant le build
- Compétences, atouts, expérience, formation et liens de contact
- Déploiement automatisé sur GitHub Pages via GitHub Actions

## Développement

```bash
npm install
npm run dev
```

## Vérification et build

```bash
npm run check
npm run build
```

`npm run build` régénère `src/data/projects.ts` depuis l’API publique GitHub, vérifie le contenu, compile TypeScript puis produit `dist/`.

## Déploiement

Le workflow `.github/workflows/deploy.yml` publie `dist/` sur GitHub Pages à chaque push sur `main`.
