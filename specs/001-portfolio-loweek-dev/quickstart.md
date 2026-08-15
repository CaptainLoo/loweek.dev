# Quickstart : Validation du portfolio loweek.dev

**Date**: 2026-08-15 | **Plan**: [plan.md](plan.md)

Guide de validation de bout en bout — prouve que la feature fonctionne conformément à
la spec. Les commandes supposent l'implémentation en place (voir `tasks.md`).

## Prérequis

- Node ≥ 22, pnpm ≥ 9 (`corepack enable` si besoin)
- Navigateurs Playwright : `pnpm exec playwright install --with-deps chromium`

## Lancer le site

```bash
pnpm install
pnpm dev            # http://localhost:4321
```

Build de production + aperçu :

```bash
pnpm build          # sortie statique dans dist/ — échoue si un contenu viole un schéma
pnpm preview
```

## Scénarios de validation

| #   | Scénario                         | Commande / action                                                         | Attendu                                                                                                              |
| --- | -------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| 1   | **Build & schémas** (FR-004/006) | `pnpm build`                                                              | Build OK ; retirer `outcome` d'un projet de test → build échoue                                                      |
| 2   | **US1 découverte**               | Ouvrir `/fr/` mobile & desktop                                            | Nom + headline + pitch visibles sans interaction ; nav vers les 3 catégories en 1 clic                               |
| 3   | **US2 projets**                  | `/fr/projets/` puis une carte                                             | Cartes perso/pro distinctes ; étude de cas avec contexte, rôle, technos, résultat ; URL directe du projet fonctionne |
| 4   | **US3 parcours**                 | `/fr/experiences/`                                                        | Timeline anti-chronologique : poste, entreprise, période, missions                                                   |
| 5   | **US4 contact** (FR-007)         | Depuis chaque page                                                        | mailto / LinkedIn / GitHub accessibles en ≤ 3 interactions                                                           |
| 6   | **US5 motion** (FR-008)          | Parcours complet en scroll ; puis émuler `prefers-reduced-motion`         | Scroll fluide sans saccade ; en reduced-motion : contenu intégral, zéro animation                                    |
| 7   | **i18n** (FR-013)                | `/` avec navigateur FR puis EN ; sélecteur de langue sur une étude de cas | Redirection selon la langue ; le switch conserve la page courante ; hreflang présents                                |
| 8   | **404** (FR-011)                 | URL inconnue                                                              | Page 404 stylée + lien accueil                                                                                       |
| 9   | **Sans JS**                      | Désactiver JS, parcourir `/fr/…`                                          | Contenu et navigation complets (hors effets)                                                                         |

## Suites automatisées

```bash
pnpm test:e2e       # Playwright : stories P1–P5 + axe (a11y) + SEO/hreflang
pnpm test:lhci      # Lighthouse CI sur le build — budgets ≥ 90/95/95/95 (mobile)
```

Attendu : 0 test en échec ; 0 violation axe sérieuse/critique ; budgets LHCI respectés
(sinon la validation bloque — constitution, Principe III).

## Checklist de sortie (Definition of Done feature)

- [ ] Les 9 scénarios manuels passent (mobile + desktop)
- [ ] `pnpm test:e2e` et `pnpm test:lhci` verts sur le build de production
- [ ] Vérification visuelle navigateur effectuée (rendu, scroll, responsive) —
      constitution, Workflow
- [ ] Pre-flight `design-taste-frontend` validé sur chaque gabarit (Principe I)
