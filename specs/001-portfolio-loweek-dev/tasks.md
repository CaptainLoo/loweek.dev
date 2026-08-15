# Tasks: Portfolio en ligne loweek.dev

**Input**: Design documents from `/specs/001-portfolio-loweek-dev/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Inclus — les E2E Playwright + axe et Lighthouse CI sont exigés par la
constitution (Principes III/IV) et le quickstart. Ils sont écrits par story, après
l'implémentation de la story (pas de TDD strict), mais bloquants pour la clôturer.

**Organization**: Tâches groupées par user story (US1–US5 de spec.md) pour livrer des
incréments indépendamment testables.

## Format: `[ID] [P?] [Story] Description`

## Path Conventions

Single project Astro à la racine du repo (voir plan.md § Project Structure).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialiser le projet Astro et l'outillage.

- [x] T001 Créer la branche git `001-portfolio-loweek-dev` et scaffolder le projet Astro 7 TypeScript strict à la racine (`pnpm create astro@latest` minimal, sortie statique) : `astro.config.ts`, `package.json`, `tsconfig.json`, `src/`, `public/`
- [x] T002 Configurer `astro.config.ts` : `site: 'https://loweek.dev'`, i18n (`defaultLocale: 'fr'`, `locales: ['fr','en']`, `prefixDefaultLocale: true`), intégration `@astrojs/sitemap`
- [x] T003 [P] Configurer Prettier (`.prettierrc` + plugin Astro) et scripts pnpm (`dev`, `build`, `preview`, `check`, `test:e2e`, `test:lhci`) dans `package.json`
- [x] T004 [P] Installer les dépendances runtime `gsap` et `lenis` ; dev : `@playwright/test`, `@axe-core/playwright`, `@lhci/cli`
- [x] T005 [P] Créer les design tokens dans `src/styles/tokens.css` (palette, typographie fluide `clamp()`, espacements, durées/easings de motion) et `src/styles/global.css` (reset, focus visibles, `::selection`) — direction validée par le skill `design-taste-frontend`
- [x] T006 [P] Auto-héberger les fontes variables retenues dans `public/fonts/` avec `@font-face` (`font-display: swap`, preload dans le layout)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Schémas de contenu, i18n, layout de base — requis par toutes les stories.

**⚠️ CRITICAL**: Aucune story ne démarre avant la fin de cette phase.

- [x] T007 Définir les collections dans `src/content.config.ts` conformes à [contracts/content-schema.md](contracts/content-schema.md) : `projects`, `experiences`, `profile` (zod + `reference()` + `image()`)
- [x] T008 [P] Créer le contenu réel initial FR/EN : `src/content/profile/{fr,en}.yaml` (identité, pitch, contacts fournis par Loïc — placeholders explicites `TODO` si un texte manque), ≥ 2 projets dans `src/content/projects/{fr,en}/` (1 perso + 1 pro) et ≥ 2 expériences dans `src/content/experiences/{fr,en}/`
- [x] T009 [P] Créer les dictionnaires d'interface typés `src/scripts/i18n.ts` (`UIDict`, `ui.fr`, `ui.en`, helpers `useTranslations`/`getRelativeLocaleUrl`)
- [x] T010 Créer le layout `src/layouts/Base.astro` : `<head>` complet (title/description par page, canonical, Open Graph + Twitter Card, `hreflang` fr/en/x-default), skip-link, slots nav/footer, `ClientRouter` (View Transitions), import des styles globaux
- [x] T011 [P] Créer `src/scripts/motion.ts` : init Lenis + GSAP/ScrollTrigger encapsulés dans `gsap.matchMedia()` avec branche `prefers-reduced-motion: reduce` inerte ; API `initMotion()`/`cleanup` compatible View Transitions
- [x] T012 [P] Créer la page racine `src/pages/index.astro` : redirection client selon `navigator.language` vers `/fr/` ou `/en/` + liens manuels fallback sans JS + hreflang x-default ([contracts/routes.md](contracts/routes.md))
- [x] T013 [P] Configurer Playwright dans `playwright.config.ts` (webServer `pnpm preview`, projets desktop + mobile) et Lighthouse CI dans `lighthouserc.json` (budgets ≥ 90/95/95/95 mobile, URLs des gabarits)

**Checkpoint**: `pnpm build` passe, schémas appliqués, `/` redirige, layout prêt.

---

## Phase 3: User Story 1 - Un recruteur découvre le profil en un coup d'œil (Priority: P1) 🎯 MVP

**Goal**: Accueil à fort impact : identité + proposition de valeur visibles sans
interaction ; navigation vers les 3 catégories en 1 interaction, sur mobile et desktop.

**Independent Test**: quickstart scénario 2 — ouvrir `/fr/` et `/en/` mobile/desktop,
identité comprise < 10 s, chaque catégorie atteignable en 1 clic.

### Implementation for User Story 1

- [x] T014 [P] [US1] Créer le composant de navigation `src/components/Nav.astro` : liens 1-interaction vers projets/expériences/contact, état actif, menu mobile accessible (clavier + ARIA), sélecteur de langue `src/components/LangSwitch.astro` conservant la page courante
- [x] T015 [P] [US1] Créer le hero `src/components/Hero.astro` : nom, headline, pitch depuis la collection `profile`, composition typographique distinctive (validée `design-taste-frontend`), LCP optimisé (pas d'image bloquante non dimensionnée)
- [x] T016 [US1] Créer l'accueil `src/pages/[locale]/index.astro` : Hero + aperçus des 3 catégories (teasers projets perso/pro + expériences) reliés aux pages de sections, footer contact
- [x] T017 [US1] E2E `tests/e2e/us1-decouverte.spec.ts` : identité visible sans interaction, 3 catégories atteignables en 1 clic depuis l'accueil, nav mobile utilisable, axe sans violation sérieuse/critique sur `/fr/` et `/en/`

**Checkpoint**: Accueil bilingue complet et testé — MVP démontrable.

---

## Phase 4: User Story 2 - Explorer les projets par catégorie (Priority: P2)

**Goal**: Index projets par catégorie + étude de cas par projet (contexte, rôle,
technologies, résultat), URLs directes partageables.

**Independent Test**: quickstart scénario 3 — cartes perso/pro distinctes, étude de cas
complète, URL profonde fonctionnelle.

### Implementation for User Story 2

- [x] T018 [P] [US2] Créer `src/components/ProjectCard.astro` : cover (`astro:assets`), titre, summary, catégorie, technologies, lien vers l'étude de cas
- [x] T019 [US2] Créer l'index `src/pages/[locale]/projets/index.astro` (segment `projets` identique en FR et EN — contrat routes.md) : sections perso/pro explicites, bascule immédiate (ancres/filtre sans rechargement), tri `order`/`date`, état vide propre si une catégorie n'a pas de projet
- [x] T020 [US2] Créer l'étude de cas `src/pages/[locale]/projets/[slug].astro` via `getStaticPaths` : les 4 volets structurés en tête, corps Markdown, galerie, liens démo/source, navigation projet précédent/suivant, SEO/OG par projet
- [x] T021 [US2] E2E `tests/e2e/us2-projets.spec.ts` : 4 volets présents sur chaque étude de cas, distinction perso/pro, accès par URL directe, parité stricte des slugs FR/EN (le build échoue si un slug manque dans une langue), axe sur index + une étude de cas

**Checkpoint**: US1 + US2 fonctionnelles indépendamment.

---

## Phase 5: User Story 3 - Consulter le parcours professionnel (Priority: P3)

**Goal**: Timeline anti-chronologique scannable : poste, entreprise, période, missions.

**Independent Test**: quickstart scénario 4.

### Implementation for User Story 3

- [x] T022 [P] [US3] Créer `src/components/Timeline.astro` : entrées anti-chronologiques, hiérarchie visuelle poste/durée scannable, liens vers projets associés (`reference`), poste actuel mis en avant
- [x] T023 [US3] Créer `src/pages/[locale]/experiences.astro` : Timeline alimentée par la collection, intro courte, SEO
- [x] T024 [US3] E2E `tests/e2e/us3-parcours.spec.ts` : ordre chronologique, champs complets par expérience, axe sur la page

**Checkpoint**: 3 sections de contenu livrées.

---

## Phase 6: User Story 4 - Entrer en contact (Priority: P4)

**Goal**: Contact par liens directs accessible partout, aboutissement ≤ 3 interactions.

**Independent Test**: quickstart scénario 5.

### Implementation for User Story 4

- [x] T025 [US4] Créer `src/components/ContactLinks.astro` (mailto, LinkedIn, GitHub depuis `profile`, `rel="noopener"`, libellés accessibles) et l'intégrer au footer du layout `Base.astro` + point d'entrée dans `Nav.astro`
- [x] T026 [US4] E2E `tests/e2e/us4-contact.spec.ts` : depuis chaque gabarit (accueil, index projets, étude de cas, expériences), contact atteignable en ≤ 3 interactions, `mailto:` et liens externes corrects

**Checkpoint**: Boucle de conversion complète.

---

## Phase 7: User Story 5 - Vivre une expérience de navigation marquante (Priority: P5)

**Goal**: Effets de scroll et transitions distinctifs, fluides, intégralement
désactivables via `prefers-reduced-motion`.

**Independent Test**: quickstart scénario 6.

### Implementation for User Story 5

- [x] T027 [US5] Brancher `motion.ts` dans le layout : smooth scroll Lenis + reveals/parallaxe ScrollTrigger sur accueil (hero, teasers), index projets (cartes) et timeline — transform/opacity uniquement, ré-init propre après chaque View Transition
- [x] T028 [US5] Chorégraphier les transitions de pages (View Transitions nommées carte → étude de cas) et micro-interactions (hover/focus nav, LangSwitch) cohérentes avec les tokens de motion
- [x] T029 [US5] E2E `tests/e2e/us5-motion.spec.ts` : avec `reducedMotion: 'reduce'` tout le contenu est présent sans animation ; scroll complet sans erreur console ; interruption d'animation (navigation directe) → état final propre
- [x] T030 [US5] Vérification visuelle navigateur (constitution) : parcours complet desktop + mobile, fluidité perçue, aucune saccade ; inclure les viewports extrêmes < 360 px et > 2560 px — captures/notes ajoutées à la PR

**Checkpoint**: Expérience « waouh » en place sans sacrifier accès ni perf.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Finitions transverses et validation finale.

- [x] T031 [P] Créer la page 404 `src/pages/404.astro` fidèle à l'identité visuelle avec retour accueil (FR/EN selon le contexte)
- [x] T032 [P] Créer `public/robots.txt` (pointant le sitemap) et vérifier la génération `sitemap-index.xml` avec les deux locales
- [x] T033 [P] Générer les visuels Open Graph (image par défaut + par projet si `seo.ogImage`) dans `src/assets/og/` et les brancher dans `Base.astro`
- [x] T034 [P] E2E transverses `tests/e2e/seo-i18n.spec.ts` : hreflang/canonical sur chaque gabarit, OG title/description/image, 404 servie sur URL inconnue, contenu complet JS désactivé, navigation 1-interaction vers chaque catégorie depuis chaque gabarit (accueil, index projets, étude de cas, expériences — FR-003)
- [x] T035 Passe d'accessibilité complète : navigation clavier de bout en bout, ordre de focus, contrastes tokens vérifiés WCAG AA, corrections éventuelles dans composants/styles
- [x] T036 Exécuter `pnpm test:lhci` sur le build de production et corriger jusqu'aux budgets ≥ 90/95/95/95 mobile (poids images/fonts, JS des îlots)
- [x] T037 Pre-flight final `design-taste-frontend` sur chaque gabarit + revue anti-template ; ajustements de composition/tokens
- [ ] T038 Dérouler [quickstart.md](quickstart.md) intégralement (9 scénarios + suites) et cocher la checklist de sortie ; vérifier qu'aucun placeholder `TODO` ne subsiste dans le contenu publié ; rédiger `README.md` (installation, ajout de contenu, commandes)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (P1)** → **Foundational (P2)** → stories.
- **US1 (Phase 3)** : requiert T007–T013 ; aucune dépendance à une autre story.
- **US2 (Phase 4)** : requiert Foundational + Nav/LangSwitch (T014) pour la navigation — sinon indépendante.
- **US3 (Phase 5)** : requiert Foundational + T014.
- **US4 (Phase 6)** : requiert Foundational (layout T010) ; s'intègre à Nav (T014).
- **US5 (Phase 7)** : requiert les gabarits des US1–US3 (elle les anime).
- **Polish (Phase 8)** : après les stories retenues.

### Parallel Opportunities

- Phase 1 : T003–T006 en parallèle après T001–T002.
- Phase 2 : T008, T009, T011, T012, T013 en parallèle après T007.
- Stories : T014/T015 (US1), T018 (US2), T022 (US3) sont parallélisables entre elles une fois la Phase 2 close.
- Phase 8 : T031–T034 en parallèle.

## Parallel Example: User Story 1

```bash
# Après T007–T013 :
Task: "T014 Nav.astro + LangSwitch.astro"
Task: "T015 Hero.astro"
# Puis T016 (assemble), puis T017 (E2E).
```

## Implementation Strategy

**MVP = Phases 1–3** (Setup + Foundational + US1) : accueil bilingue impactant,
navigable, testé — démontrable seul. Ensuite livraison incrémentale : US2 (projets,
cœur de la preuve) → US3 (parcours) → US4 (contact) → US5 (motion) → Polish. Chaque
checkpoint est un état stable commitable ; valider la story au checkpoint avant de
poursuivre. Commits par tâche ou groupe logique sur la branche
`001-portfolio-loweek-dev`.
