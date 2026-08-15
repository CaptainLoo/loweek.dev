# loweek.dev

Portfolio personnel de Loïc Dumont. Site statique bilingue FR/EN construit avec
[Astro 7](https://astro.build), animé avec GSAP ScrollTrigger + Lenis, développé en
spec-driven development ([GitHub Spec Kit](https://github.com/github/spec-kit)).

## Démarrer

```bash
pnpm install
pnpm dev          # http://localhost:4321
```

## Commandes

| Commande         | Effet                                                                   |
| ---------------- | ----------------------------------------------------------------------- |
| `pnpm dev`       | Serveur de développement                                                |
| `pnpm build`     | Build de production dans `dist/` (échoue si un contenu viole un schéma) |
| `pnpm preview`   | Sert `dist/` en local                                                   |
| `pnpm check`     | `astro check` + vérification Prettier                                   |
| `pnpm format`    | Formatage Prettier                                                      |
| `pnpm test:e2e`  | Suite Playwright (parcours, a11y axe, SEO, motion)                      |
| `pnpm test:lhci` | Lighthouse CI, budgets bloquants ≥ 90/95/95/95 (mobile)                 |

## Ajouter du contenu (aucun code requis)

Le contenu vit dans `src/content/` et est validé à la compilation
(`src/content.config.ts`). Chaque contenu existe en deux langues, **même slug**
dans `fr/` et `en/` (le build échoue sinon).

- **Projet** : `src/content/projects/{fr,en}/<slug>.md` — frontmatter obligatoire :
  `title`, `category` (`perso` | `pro`), `context`, `role`, `technologies`,
  `outcome`, `summary`, `cover`, `date`. Le corps Markdown est l'étude de cas.
- **Expérience** : `src/content/experiences/{fr,en}/<slug>.yaml` — `position`,
  `company`, `start`, `end` (`null` = poste actuel), `missions`.
- **Profil** : `src/content/profile/{fr,en}.yaml` — identité, pitch, contacts, SEO.

## Structure

- `src/pages/[locale]/…` : gabarits (accueil, projets, étude de cas, parcours)
- `src/styles/tokens.css` : design tokens (source de vérité visuelle)
- `src/scripts/motion.ts` : Lenis + ScrollTrigger, gated `prefers-reduced-motion`
- `specs/001-portfolio-loweek-dev/` : spec, plan, tâches et contrats du projet
- `.specify/memory/constitution.md` : principes non négociables du projet
