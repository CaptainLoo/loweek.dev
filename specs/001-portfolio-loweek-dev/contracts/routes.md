# Contrat : Routes & URLs

**Date**: 2026-08-15 | **Plan**: [../plan.md](../plan.md)

Toutes les pages sont générées statiquement. Les URLs sont l'interface publique du site
(FR-010, FR-013) — elles sont stables et partageables.

## Table des routes

| URL                                           | Page                  | Contenu                                                                             | Notes                                                                       |
| --------------------------------------------- | --------------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `/`                                           | Redirection de langue | Détecte `navigator.language` → `/fr/` ou `/en/` ; liens manuels en fallback sans JS | `<meta>`/liens hreflang `x-default`                                         |
| `/fr/` · `/en/`                               | Accueil               | Hero (nom, headline, pitch), aperçus des 3 catégories, contact                      | US1                                                                         |
| `/fr/projets/` · `/en/projets/`               | Index projets         | Cartes par catégorie perso/pro, bascule immédiate                                   | US2 — segment `projets` identique dans les deux langues (simplicité, YAGNI) |
| `/fr/projets/<slug>/` · `/en/projets/<slug>/` | Étude de cas          | Contexte, rôle, technologies, résultat, visuels, liens                              | US2, FR-014                                                                 |
| `/fr/experiences/` · `/en/experiences/`       | Parcours              | Timeline anti-chronologique                                                         | US3                                                                         |
| `/404` (+ toute URL inconnue)                 | 404                   | Identité visuelle du site + retour accueil                                          | FR-011                                                                      |
| `/sitemap-index.xml`                          | Sitemap               | Générée au build, toutes locales                                                    | FR-012                                                                      |
| `/robots.txt`                                 | Robots                | Autorise l'indexation, pointe le sitemap                                            | FR-012                                                                      |

## Invariants

- **Navigation 1-interaction** : le composant de navigation (présent sur toutes les
  pages) mène vers projets (perso et pro via ancres/filtres), expériences et contact —
  chaque catégorie atteignable en 1 interaction (FR-003, SC-002).
- **Contact 3-interactions max** : liens directs `mailto:`, LinkedIn, GitHub présents
  dans la navigation et/ou le footer de chaque page (FR-007) ; cibles externes en
  nouvel onglet avec `rel="noopener"`.
- **Parité linguistique** : chaque page a son équivalente dans l'autre langue ; le
  sélecteur de langue conserve la page courante (projet FR ↔ même projet EN).
  Chaque page émet `<link rel="alternate" hreflang>` vers ses variantes + `x-default`.
- **SEO/partage** : chaque page émet `title`, `meta description`, balises Open Graph +
  Twitter Card avec visuel (SC-008) et URL canonique en `https://loweek.dev`.
- **Slugs** : kebab-case ASCII, stables — un slug publié ne change plus (les URLs
  partagées ne cassent pas).
- **Sans JavaScript** : tout le contenu des pages (hors `/`) est rendu dans le HTML
  statique ; la navigation et les liens de contact fonctionnent sans JS (edge case
  spec « JS désactivé »).
