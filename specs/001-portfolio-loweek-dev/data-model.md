# Data Model: Portfolio loweek.dev

**Date**: 2026-08-15 | **Plan**: [plan.md](plan.md)

Contenu = fichiers versionnés, validés au build par les schémas des Content Collections
(zod). Toute violation de schéma **casse le build** — c'est le mécanisme d'application
de FR-004/FR-006.

## Entité : Project (collection `projects`)

Un fichier Markdown par projet **et par langue** : `src/content/projects/{fr|en}/<slug>.md`.
Le corps Markdown est l'étude de cas ; le frontmatter porte les champs structurés.

| Champ          | Type               | Requis              | Règles                                                              |
| -------------- | ------------------ | ------------------- | ------------------------------------------------------------------- |
| `title`        | string             | ✅                  | non vide                                                            |
| `category`     | `'perso' \| 'pro'` | ✅                  | enum stricte (FR-002)                                               |
| `context`      | string             | ✅                  | résumé du contexte (FR-004)                                         |
| `role`         | string             | ✅                  | rôle tenu (FR-004)                                                  |
| `technologies` | string[]           | ✅                  | ≥ 1 entrée (FR-004)                                                 |
| `outcome`      | string             | ✅                  | résultat obtenu (FR-004)                                            |
| `summary`      | string             | ✅                  | accroche pour la carte (≤ 200 car.)                                 |
| `cover`        | image              | ✅                  | visuel de carte, optimisé par `astro:assets`                        |
| `gallery`      | image[]            | ⬜                  | visuels de l'étude de cas                                           |
| `links.demo`   | url                | ⬜                  | démo publique                                                       |
| `links.source` | url                | ⬜                  | code source si public                                               |
| `confidential` | boolean            | ⬜ (défaut `false`) | si `true` : pas de nom de client dans le contenu (rappel éditorial) |
| `date`         | date               | ✅                  | pour le tri                                                         |
| `order`        | number             | ⬜                  | priorité d'affichage manuelle (prime sur `date`)                    |
| `draft`        | boolean            | ⬜ (défaut `false`) | exclu du build si `true`                                            |

**Relations** : `slug` identique entre `fr/` et `en/` → liaison des versions
linguistiques (sélecteur de langue, hreflang). Référencé par `Experience.projects[]`.

**Tri** : `order` croissant si présent, sinon `date` décroissante.

## Entité : Experience (collection `experiences`)

Data collection (YAML/JSON) : `src/content/experiences/{fr|en}/<slug>.yaml`.

| Champ          | Type         | Requis | Règles                                                  |
| -------------- | ------------ | ------ | ------------------------------------------------------- |
| `position`     | string       | ✅     | intitulé du poste (FR-005)                              |
| `company`      | string       | ✅     | entreprise (FR-005)                                     |
| `start`        | date         | ✅     | début (FR-005)                                          |
| `end`          | date \| null | ✅     | `null` = poste actuel                                   |
| `missions`     | string[]     | ✅     | ≥ 1 mission clé (FR-005)                                |
| `technologies` | string[]     | ⬜     | technologies notables                                   |
| `projects`     | slug[]       | ⬜     | références vers `projects` (validées par `reference()`) |

**Règles** : `end` ≥ `start` si non null. Affichage en ordre anti-chronologique
(`start` décroissant), au plus un poste `end: null` mis en avant.

## Entité : Profile (collection `profile`, singleton par langue)

`src/content/profile/{fr|en}.yaml` — exactement un fichier par langue.

| Champ               | Type   | Requis | Règles                                   |
| ------------------- | ------ | ------ | ---------------------------------------- |
| `name`              | string | ✅     | « Loïc … »                               |
| `headline`          | string | ✅     | rôle/titre affiché dans le hero (FR-001) |
| `pitch`             | string | ✅     | proposition de valeur (FR-001)           |
| `avatar`            | image  | ⬜     | photo/avatar                             |
| `contacts.email`    | email  | ✅     | lien `mailto:` (FR-007)                  |
| `contacts.linkedin` | url    | ✅     | profil LinkedIn (FR-007)                 |
| `contacts.github`   | url    | ✅     | profil GitHub (FR-007)                   |
| `seo.description`   | string | ✅     | meta description par langue (FR-012)     |
| `seo.ogImage`       | image  | ⬜     | visuel de partage (SC-008)               |

## Catégorie

Pas d'entité stockée : les catégories sont l'enum `category` (`perso`/`pro`) plus la
section expériences. Les libellés/descriptions de catégories vivent dans les
dictionnaires d'interface (`src/scripts/i18n.ts`), typés par locale.

## Locales

`fr` (défaut) et `en`. Invariants inter-langues :

- Tout slug de projet présent en `fr` DOIT exister en `en` et réciproquement —
  **parité stricte vérifiée au build** (pas de fallback : un contenu sans sa
  traduction fait échouer la compilation).
- Les dictionnaires d'interface exposent les mêmes clés dans les deux langues
  (garanti par le type TypeScript commun).

## State transitions

Contenu sans workflow d'états : `draft: true` → invisible ; publication = passage à
`false` (ou suppression du champ) + build.
