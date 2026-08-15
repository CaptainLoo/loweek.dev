# Research: Portfolio loweek.dev

**Date**: 2026-08-15 | **Spec**: [spec.md](spec.md)

## R1 — Framework de rendu

- **Decision**: Astro 7 (v7.2.x, sortie 2026-08), TypeScript, sortie 100 % statique
  (`output: 'static'`).
- **Rationale**:
  - Zéro JavaScript par défaut → aligne directement le Principe III (Lighthouse ≥ 90
    mobile) ; le JS n'est chargé que là où on l'ajoute (animations).
  - Content Collections natives avec schémas typés → répond à FR-006 (contenu séparé de
    la présentation) sans CMS (Principe VI).
  - Routing i18n intégré (`i18n.routing`) → FR-013 (FR/EN avec URLs par langue).
  - Astro 7 : compilateur Rust + Vite 8, builds rapides ; écosystème mature.
  - Pages d'étude de cas générées depuis les collections (`getStaticPaths`) → FR-014.
- **Alternatives considered**:
  - **Next.js** : SSG possible mais runtime React embarqué par défaut, hydratation plus
    lourde, complexité inutile pour un site sans état applicatif → contraire au VI.
  - **SvelteKit** : excellent runtime, mais moins orienté "contenu statique + îlots" ;
    content tooling moins direct que les Content Collections.
  - **Site vanilla (HTML/CSS/JS + Vite)** : maximal en contrôle mais i18n, collections,
    sitemap, routing d'études de cas à réécrire à la main → coût de maintenance.

## R2 — Animations & effets de scroll

- **Decision**: **GSAP + ScrollTrigger** (licence gratuite depuis 2024, plugins inclus)
  - **Lenis** pour le smooth scroll, chargés en îlots/scripts ciblés. Transitions de
    pages via l'API **View Transitions** native pilotée par Astro (`ClientRouter`).
    Gating systématique par `gsap.matchMedia()` sur `prefers-reduced-motion`.
- **Rationale**:
  - ScrollTrigger est l'outil de référence pour les effets scroll maîtrisés (pin,
    scrub, reveal) avec un contrôle fin des performances (transform/opacity only).
  - Lenis est léger (~4 kB) et donne le rendu "site d'agence" attendu, désactivable
    proprement (reduced motion, mobile si besoin).
  - `matchMedia` centralise le respect de `prefers-reduced-motion` (FR-008, US5).
- **Alternatives considered**:
  - **Motion (ex-Framer Motion) vanilla** : bon, mais scroll-scrubbing complexe moins
    outillé que ScrollTrigger.
  - **CSS scroll-driven animations** : prometteur et natif, mais support Safari encore
    partiel pour un usage central en 2026 → utilisable en progressive enhancement
    ponctuel, pas comme moteur principal.
  - **Locomotive Scroll** : remplacé de fait par Lenis (même auteurs d'usages, plus
    maintenu activement).

## R3 — Styling

- **Decision**: CSS natif (scoped styles Astro) + design tokens en custom properties
  (`src/styles/tokens.css`), typographie fluide (`clamp()`), layers/`@media` modernes.
  Pas de framework CSS.
- **Rationale**: contrôle total requis par le Principe I (anti-template) — les
  frameworks utilitaires poussent vers des rendus reconnaissables ; zéro dépendance,
  zéro purge, poids minimal (Principe III/VI). Le skill `design-taste-frontend`
  travaille au niveau des tokens et compositions, pas d'un framework.
- **Alternatives considered**: **Tailwind CSS 4** (rapide, mais esthétique par défaut
  reconnaissable et abstraction inutile pour un seul site) ; **CSS-in-JS** (coût
  runtime injustifié en statique).

## R4 — i18n FR/EN

- **Decision**: i18n routing Astro : `defaultLocale: 'fr'`, `locales: ['fr', 'en']`,
  `prefixDefaultLocale: true` → URLs `/fr/...` et `/en/...`. Page racine `/` minimale
  qui redirige selon `navigator.language` (fallback lien manuel), balises
  `hreflang`/`x-default` sur toutes les pages. Chaînes d'interface dans des
  dictionnaires TypeScript typés ; contenu long (projets, expériences) dupliqué par
  locale dans les collections.
- **Rationale**: URLs propres par langue (FR-013), détection navigateur sans serveur
  (site statique), SEO correct via hreflang. Contenu par fichier et par langue = simple
  à éditer (Principe VI).
- **Alternatives considered**: middleware serveur de détection (exclu : hébergement
  statique) ; bibliothèques i18n externes (astro-i18next…) — inutiles, le natif suffit.

## R5 — Contenu & données

- **Decision**: Content Collections Astro avec schémas zod stricts :
  `projects` (Markdown + frontmatter, un fichier par projet et par langue),
  `experiences` (data collection JSON/YAML par langue), `profile` (données globales).
  Visuels optimisés par `astro:assets` (AVIF/WebP, dimensions imposées).
- **Rationale**: FR-006 et SC-006 — ajouter un projet = ajouter un fichier Markdown ;
  le schéma zod rend les quatre volets (contexte, rôle, technologies, résultat)
  **obligatoires à la compilation** (FR-004 vérifié par le build).
- **Alternatives considered**: CMS headless (Sanity, Contentful) — interdit par YAGNI
  tant que Loïc est seul éditeur ; JSON unique global — moins lisible à éditer.

## R6 — Tests & qualité

- **Decision**: **Playwright** pour les parcours E2E (stories P1–P5) +
  **@axe-core/playwright** pour l'accessibilité automatisée ; **Lighthouse CI**
  (`@lhci/cli`) avec budgets bloquants (perf ≥ 90, a11y ≥ 95, BP ≥ 95, SEO ≥ 95) ;
  `astro check` + Prettier. Vérification visuelle manuelle dans le navigateur pour
  chaque tâche UI (constitution, Workflow).
- **Rationale**: la valeur testable du site est dans le navigateur (scroll, navigation,
  a11y) → E2E d'abord, pas de couche unitaire artificielle (YAGNI). Lighthouse CI rend
  le Principe III exécutoire.
- **Alternatives considered**: Vitest unitaire seul (ne prouve rien sur le rendu) ;
  tests visuels par snapshots (fragiles avec animations — reporté).

## R7 — Outillage & déploiement

- **Decision**: pnpm (constitution), Node ≥ 22, repo GitHub (`gh` CLI, compte
  CaptainLoo), branche `001-portfolio-loweek-dev`, CI GitHub Actions (build +
  Playwright + LHCI) ajoutée quand le squelette tourne. Sortie `dist/` statique,
  hébergement décidé plus tard (compatible tout hébergeur statique).
- **Rationale**: colle aux outils déjà authentifiés ; aucune décision d'hébergement
  requise pour avancer (assumption de la spec).
- **Alternatives considered**: monorepo/workspaces — inutile pour un seul site.

## Sources

- [Astro 7: Rust Compiler and Vite 8 — InfoQ](https://www.infoq.com/news/2026/08/astro-7-release-speed/)
- [Upgrade Astro | Docs](https://docs.astro.build/en/upgrade-astro/)
- [astro — npm versions](https://www.npmjs.com/package/astro?activeTab=versions)
