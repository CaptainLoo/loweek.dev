export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

/** Dictionnaire d'interface : le type commun garantit la parité des clés FR/EN. */
type UIDict = {
  nav: { home: string; projects: string; experiences: string; contact: string; menu: string };
  categories: {
    perso: { label: string; blurb: string };
    pro: { label: string; blurb: string };
    experiences: { label: string; blurb: string };
  };
  home: { projectsCta: string; experiencesCta: string; featured: string; about: string };
  studyCta: { title: string; email: string; linkedin: string };
  projects: {
    title: string;
    intro: string;
    empty: string;
    caseStudy: { context: string; role: string; technologies: string; outcome: string };
    links: { demo: string; source: string };
    backToIndex: string;
    prev: string;
    next: string;
  };
  experiences: { title: string; intro: string; current: string; relatedProjects: string };
  contact: { title: string; email: string; linkedin: string; github: string };
  a11y: { skipToContent: string; langSwitch: string; mainNav: string };
  notFound: { title: string; body: string; back: string };
  meta: { titleSuffix: string };
};

export const ui: Record<Locale, UIDict> = {
  fr: {
    nav: {
      home: 'Accueil',
      projects: 'Projets',
      experiences: 'Parcours',
      contact: 'Contact',
      menu: 'Menu',
    },
    categories: {
      perso: {
        label: 'Projets personnels',
        blurb: 'Explorations, outils et idées menées de bout en bout.',
      },
      pro: {
        label: 'Projets professionnels',
        blurb: 'Réalisations livrées en contexte réel, avec des équipes et des contraintes.',
      },
      experiences: {
        label: 'Parcours',
        blurb: 'Les postes, les missions et ce qu’ils ont construit.',
      },
    },
    home: {
      projectsCta: 'Voir les projets',
      experiencesCta: 'Voir le parcours',
      featured: 'Projets phares',
      about: 'À propos',
    },
    studyCta: {
      title: 'Un défi d’opérations ou d’automatisation ? Parlons-en.',
      email: 'M’écrire',
      linkedin: 'LinkedIn',
    },
    projects: {
      title: 'Projets',
      intro: 'Sélection de réalisations, personnelles et professionnelles.',
      empty: 'De nouveaux projets arrivent bientôt.',
      caseStudy: {
        context: 'Contexte',
        role: 'Rôle',
        technologies: 'Technologies',
        outcome: 'Résultat',
      },
      links: { demo: 'Voir la démo', source: 'Code source' },
      backToIndex: 'Tous les projets',
      prev: 'Projet précédent',
      next: 'Projet suivant',
    },
    experiences: {
      title: 'Parcours',
      intro: 'Les étapes qui ont construit ma pratique.',
      current: 'Aujourd’hui',
      relatedProjects: 'Projets liés',
    },
    contact: {
      title: 'Entrons en contact',
      email: 'M’écrire',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
    a11y: {
      skipToContent: 'Aller au contenu',
      langSwitch: 'Changer de langue',
      mainNav: 'Navigation principale',
    },
    notFound: {
      title: 'Page introuvable',
      body: 'Cette page n’existe pas, ou plus.',
      back: 'Retour à l’accueil',
    },
    meta: { titleSuffix: 'Loïc Dumont' },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      experiences: 'Experience',
      contact: 'Contact',
      menu: 'Menu',
    },
    categories: {
      perso: {
        label: 'Personal projects',
        blurb: 'Explorations, tools and ideas built end to end.',
      },
      pro: {
        label: 'Professional projects',
        blurb: 'Work shipped in real conditions, with teams and constraints.',
      },
      experiences: { label: 'Experience', blurb: 'The roles, the missions, and what they built.' },
    },
    home: {
      projectsCta: 'View projects',
      experiencesCta: 'View experience',
      featured: 'Selected work',
      about: 'About',
    },
    studyCta: {
      title: 'An operations or automation challenge? Let’s talk.',
      email: 'Email me',
      linkedin: 'LinkedIn',
    },
    projects: {
      title: 'Projects',
      intro: 'Selected work, personal and professional.',
      empty: 'New projects are on the way.',
      caseStudy: {
        context: 'Context',
        role: 'Role',
        technologies: 'Technologies',
        outcome: 'Outcome',
      },
      links: { demo: 'View demo', source: 'Source code' },
      backToIndex: 'All projects',
      prev: 'Previous project',
      next: 'Next project',
    },
    experiences: {
      title: 'Experience',
      intro: 'The steps that shaped how I work.',
      current: 'Present',
      relatedProjects: 'Related projects',
    },
    contact: {
      title: 'Get in touch',
      email: 'Email me',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
    a11y: {
      skipToContent: 'Skip to content',
      langSwitch: 'Switch language',
      mainNav: 'Main navigation',
    },
    notFound: {
      title: 'Page not found',
      body: 'This page does not exist, or not anymore.',
      back: 'Back to home',
    },
    meta: { titleSuffix: 'Loïc Dumont' },
  },
};

export function useTranslations(locale: Locale) {
  return ui[locale];
}

/** Construit une URL locale : localePath('fr', '/projets/') → '/fr/projets/' */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `/${locale}${clean}`;
}

/** L'URL équivalente dans l'autre langue (le segment de section est identique). */
export function alternatePath(locale: Locale, pathname: string): string {
  const other: Locale = locale === 'fr' ? 'en' : 'fr';
  return pathname.replace(new RegExp(`^/${locale}(/|$)`), `/${other}$1`);
}
