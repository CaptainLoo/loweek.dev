# Implementation Plan: Portfolio en ligne loweek.dev

**Branch**: `001-portfolio-loweek-dev` | **Date**: 2026-08-15 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-portfolio-loweek-dev/spec.md`

## Summary

Site portfolio statique bilingue FR/EN sur loweek.dev : accueil à fort impact visuel,
catégories projets perso / projets pro / expériences, étude de cas dédiée par projet,
contact par liens directs. Approche : **Astro 7** en sortie 100 % statique, contenu en
**Content Collections** typées (zod), effets de scroll **GSAP ScrollTrigger + Lenis**
gated par `prefers-reduced-motion`, CSS natif à base de design tokens, tests
**Playwright + axe** et **Lighthouse CI** avec budgets bloquants. Détail des décisions :
[research.md](research.md).

## Technical Context

**Language/Version**: TypeScript (strict), Node ≥ 22

**Primary Dependencies**: Astro 7.2.x, GSAP (+ ScrollTrigger), Lenis ; dev : Playwright,
@axe-core/playwright, @lhci/cli, Prettier

**Storage**: Aucun backend — contenu en fichiers (Content Collections Markdown/JSON),
build statique

**Testing**: Playwright (E2E stories P1–P5), axe-core (a11y), Lighthouse CI (budgets),
`astro check`

**Target Platform**: Web statique (`dist/`), navigateurs evergreen, mobile-first,
hébergeur statique choisi ultérieurement

**Project Type**: Site web statique single-project

**Performance Goals**: Lighthouse mobile ≥ 90/95/95/95 ; LCP < 2,5 s ; CLS < 0,1 ;
INP < 200 ms ; scroll 60 fps perçus (animations transform/opacity uniquement)

**Constraints**: WCAG 2.1 AA ; `prefers-reduced-motion` intégralement respecté ;
contenu essentiel accessible sans JavaScript ; bilingue FR/EN avec URLs par langue ;
ajout de contenu sans modification de composants

**Scale/Scope**: ~8–10 gabarits de pages ; ~10–20 projets, ~5–10 expériences ;
2 locales ; un seul éditeur

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

| Principe                                             | Conformité du plan                                                                                                    | Statut |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------ |
| I. Design distinctif                                 | CSS tokens sur mesure, pas de framework CSS ; validation `design-taste-frontend` prévue à chaque tâche UI             | ✅     |
| II. Motion au service du contenu                     | GSAP `matchMedia` + Lenis désactivé sous `prefers-reduced-motion` ; animations transform/opacity only                 | ✅     |
| III. Performance                                     | Astro statique zéro-JS par défaut ; Lighthouse CI budgets bloquants ; `astro:assets` pour les images                  | ✅     |
| IV. Accessibilité                                    | axe-core dans les E2E ; sémantique HTML des gabarits ; contenu accessible sans JS                                     | ✅     |
| V. Contenu structuré                                 | Collections `projects`/`experiences`/`profile` ; schéma zod rend contexte/rôle/technos/résultat obligatoires au build | ✅     |
| VI. Simplicité                                       | Pas de backend, pas de CMS, pas de framework UI, dépendances runtime limitées à GSAP + Lenis                          | ✅     |
| Contraintes (pnpm, git par feature, SEO, responsive) | pnpm ; branche `001-portfolio-loweek-dev` ; sitemap + OG + hreflang ; mobile-first                                    | ✅     |

**Gate initial : PASS** — aucune violation, tableau Complexity Tracking sans objet.

**Re-check post-Phase 1 : PASS** — le design (data model, contrats de routes/contenu)
n'introduit ni backend, ni dépendance nouvelle, ni dérogation.

## Project Structure

### Documentation (this feature)

```text
specs/001-portfolio-loweek-dev/
├── plan.md              # Ce fichier
├── research.md          # Phase 0 — décisions & alternatives
├── data-model.md        # Phase 1 — entités & schémas de contenu
├── quickstart.md        # Phase 1 — guide de validation
├── contracts/
│   ├── content-schema.md   # Contrat des collections de contenu
│   └── routes.md           # Contrat des URLs (i18n, études de cas, 404)
└── tasks.md             # Phase 2 (/speckit-tasks — pas créé ici)
```

### Source Code (repository root)

```text
astro.config.ts          # i18n, sitemap, assets
package.json             # pnpm, scripts (dev/build/test/lhci)
src/
├── content.config.ts    # Schémas zod des collections
├── content/
│   ├── projects/        # 1 fichier .md par projet et par langue (fr/, en/)
│   ├── experiences/     # données par langue (fr/, en/)
│   └── profile/         # identité, canaux de contact (fr/, en/)
├── layouts/
│   └── Base.astro       # <head> SEO/OG/hreflang, nav, footer, ClientRouter
├── pages/
│   ├── index.astro      # Redirection de langue (navigator.language + fallback)
│   ├── 404.astro
│   └── [locale]/
│       ├── index.astro          # Accueil (hero, aperçus catégories)
│       ├── projets/
│       │   ├── index.astro      # Cartes par catégorie (perso/pro)
│       │   └── [slug].astro     # Étude de cas
│       ├── experiences.astro    # Parcours chronologique
│       └── (contact intégré au layout — pas de page dédiée)
├── components/          # Hero, Nav, ProjectCard, CaseStudy, Timeline, LangSwitch…
├── styles/
│   ├── tokens.css       # Design tokens (couleurs, typo fluide, espacements, motion)
│   └── global.css
├── scripts/
│   ├── motion.ts        # Init GSAP/ScrollTrigger/Lenis + matchMedia reduced-motion
│   └── i18n.ts          # Dictionnaires d'interface typés FR/EN
public/
├── fonts/               # Fontes variables auto-hébergées
└── favicon.svg
tests/
└── e2e/                 # Playwright : us1-decouverte, us2-projets, us3-parcours,
                         # us4-contact, us5-motion, a11y (axe), seo
lighthouserc.json        # Budgets Lighthouse CI
```

**Structure Decision**: single-project Astro à la racine du repo — un seul site, un seul
déployable ; les chemins ci-dessus sont les chemins réels attendus après implémentation.

## Complexity Tracking

Sans objet — aucune violation de la constitution à justifier.
