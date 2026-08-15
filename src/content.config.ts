import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Contrat de contenu — voir specs/001-portfolio-loweek-dev/contracts/content-schema.md
 * Un contenu invalide fait échouer le build (FR-004, FR-006).
 */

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

const experiences = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/experiences' }),
  schema: z
    .object({
      position: z.string().min(1),
      company: z.string().min(1),
      start: z.coerce.date(),
      end: z.coerce.date().nullable(),
      missions: z.array(z.string().min(1)).min(1),
      compact: z.boolean().default(false),
      technologies: z.array(z.string()).optional(),
      projects: z.array(reference('projects')).optional(),
    })
    .refine((e) => e.end === null || e.end >= e.start, {
      message: 'end doit être postérieure à start',
    }),
});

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
      about: z.array(z.string().min(1)).optional(),
      stats: z
        .array(z.object({ value: z.string().min(1), label: z.string().min(1) }))
        .max(4)
        .optional(),
      seo: z.object({
        description: z.string().min(1),
        ogImage: image().optional(),
      }),
    }),
});

export const collections = { projects, experiences, profile };
