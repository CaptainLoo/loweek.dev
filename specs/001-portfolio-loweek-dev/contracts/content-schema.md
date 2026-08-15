# Contrat : Schémas de contenu (Content Collections)

**Date**: 2026-08-15 | **Plan**: [../plan.md](../plan.md) | **Modèle**: [../data-model.md](../data-model.md)

Contrat entre le contenu (fichiers édités par Loïc) et la présentation (composants).
Appliqué à la compilation par `src/content.config.ts` — un contenu invalide fait
échouer le build (FR-004, FR-006, SC-006).

## `projects` — Markdown, `src/content/projects/{fr|en}/<slug>.md`

```ts
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      category: z.enum(['perso', 'pro']),
      context: z.string().min(1),
      role: z.string().min(1),
      technologies: z.array(z.string().min(1)).min(1),
      outcome: z.string().min(1),
      summary: z.string().min(1).max(200),
      cover: image(),
      gallery: z.array(image()).optional(),
      links: z
        .object({
          demo: z.string().url().optional(),
          source: z.string().url().optional(),
        })
        .optional(),
      confidential: z.boolean().default(false),
      date: z.coerce.date(),
      order: z.number().int().optional(),
      draft: z.boolean().default(false),
    }),
});
```

Corps Markdown = étude de cas (sections libres ; visuels via `astro:assets`).

## `experiences` — YAML, `src/content/experiences/{fr|en}/<slug>.yaml`

```ts
const experiences = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/experiences' }),
  schema: z
    .object({
      position: z.string().min(1),
      company: z.string().min(1),
      start: z.coerce.date(),
      end: z.coerce.date().nullable(),
      missions: z.array(z.string().min(1)).min(1),
      technologies: z.array(z.string()).optional(),
      projects: z.array(reference('projects')).optional(),
    })
    .refine((e) => e.end === null || e.end >= e.start),
});
```

## `profile` — YAML, `src/content/profile/{fr|en}.yaml`

```ts
const profile = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/profile' }),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      headline: z.string().min(1),
      pitch: z.string().min(1),
      avatar: image().optional(),
      contacts: z.object({
        email: z.string().email(),
        linkedin: z.string().url(),
        github: z.string().url(),
      }),
      seo: z.object({
        description: z.string().min(1),
        ogImage: image().optional(),
      }),
    }),
});
```

## Dictionnaires d'interface — `src/scripts/i18n.ts`

Chaînes courtes de l'UI (libellés de navigation, catégories, boutons, 404) :

```ts
type UIDict = {
  nav: { home: string; projects: string; experiences: string; contact: string };
  categories: { perso: { label: string; blurb: string }; pro: { label: string; blurb: string } };
  a11y: { skipToContent: string; langSwitch: string };
  notFound: { title: string; back: string };
  // … clés ajoutées au fil des composants, le type est la source de vérité
};
export const ui: Record<'fr' | 'en', UIDict> = { fr: {…}, en: {…} };
```

Le type commun `UIDict` garantit la parité des clés FR/EN à la compilation.

## Règles transverses

- **Parité des slugs** : même ensemble de slugs dans `fr/` et `en/` pour `projects` et
  `experiences` — parité stricte vérifiée au build (échec de compilation si un slug
  manque dans une langue ; pas de fallback).
- **Ajout de contenu = zéro code** : créer les fichiers `fr/<slug>.md` + `en/<slug>.md`
  conformes au schéma suffit à faire apparaître cartes, étude de cas, entrées sitemap
  et hreflang (SC-006).
- **Images** : toujours passées par `astro:assets` (`image()` dans les schémas) —
  jamais de chemin brut vers `public/` pour le contenu.
