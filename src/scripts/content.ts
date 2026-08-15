import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, type Locale } from './i18n';

/** id de collection : `fr/mon-slug` → { locale: 'fr', slug: 'mon-slug' } */
export function splitId(id: string): { locale: Locale; slug: string } {
  const [locale, ...rest] = id.split('/');
  return { locale: locale as Locale, slug: rest.join('/') };
}

function assertParity(kind: string, ids: string[]): void {
  const byLocale = new Map<string, Set<string>>(locales.map((l) => [l, new Set<string>()]));
  for (const id of ids) {
    const { locale, slug } = splitId(id);
    byLocale.get(locale)?.add(slug);
  }
  for (const a of locales) {
    for (const b of locales) {
      for (const slug of byLocale.get(a) ?? []) {
        if (!byLocale.get(b)?.has(slug)) {
          throw new Error(
            `[content] Parité FR/EN rompue pour ${kind} : « ${a}/${slug} » n'a pas d'équivalent « ${b}/${slug} ». ` +
              'Chaque contenu doit exister dans les deux langues (contrat content-schema.md).',
          );
        }
      }
    }
  }
}

/** Projets publiés d'une locale, triés (order croissant, puis date décroissante). */
export async function getProjects(locale: Locale): Promise<CollectionEntry<'projects'>[]> {
  const all = (await getCollection('projects')).filter((p) => !p.data.draft);
  assertParity(
    'projects',
    all.map((p) => p.id),
  );
  return all
    .filter((p) => splitId(p.id).locale === locale)
    .sort((a, b) => {
      const ao = a.data.order ?? Number.POSITIVE_INFINITY;
      const bo = b.data.order ?? Number.POSITIVE_INFINITY;
      if (ao !== bo) return ao - bo;
      return b.data.date.getTime() - a.data.date.getTime();
    });
}

/** Expériences d'une locale, ordre anti-chronologique. */
export async function getExperiences(locale: Locale): Promise<CollectionEntry<'experiences'>[]> {
  const all = await getCollection('experiences');
  assertParity(
    'experiences',
    all.map((e) => e.id),
  );
  return all
    .filter((e) => splitId(e.id).locale === locale)
    .sort((a, b) => b.data.start.getTime() - a.data.start.getTime());
}

/** Profil d'une locale (singleton obligatoire). */
export async function getProfile(locale: Locale): Promise<CollectionEntry<'profile'>> {
  const all = await getCollection('profile');
  assertParity(
    'profile',
    all.map((p) => `${p.id}/profile`),
  );
  const entry = all.find((p) => p.id === locale);
  if (!entry) throw new Error(`[content] Profil manquant pour la locale « ${locale} ».`);
  return entry;
}
