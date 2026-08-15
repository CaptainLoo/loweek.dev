<!--
Sync Impact Report
- Version change: (template) → 1.0.0
- Modified principles: n/a (initial ratification)
- Added sections:
  - Core Principles (I–VI)
  - Contraintes & Standards
  - Workflow de développement
  - Governance
- Removed sections: none
- Follow-up TODOs: none
-->

# Constitution du Portfolio loweek.dev

## Core Principles

### I. Design distinctif (anti-template)

Le site DOIT avoir une direction artistique intentionnelle et reconnaissable. Tout rendu qui
pourrait être confondu avec un template générique (hero centré + 3 cards + footer standard,
palettes par défaut, ombres et dégradés génériques) est un échec, pas un livrable.
Chaque écran DOIT être validé contre le skill `design-taste-frontend` (pre-flight check)
avant d'être considéré comme terminé.

**Rationale** : l'objectif premier du portfolio est de marquer de potentiels employeurs ;
un rendu générique détruit la proposition de valeur du projet.

### II. Motion au service du contenu

Les effets de scroll et la navigation moderne sont des exigences produit, pas des
décorations. Chaque animation DOIT servir la lecture (hiérarchie, transition, orientation)
et DOIT rester fluide (60 fps perçus, pas de jank au scroll). `prefers-reduced-motion`
DOIT être respecté : le site reste pleinement utilisable sans aucune animation.

**Rationale** : le "wow" recherché vient de la maîtrise du mouvement, pas de sa quantité ;
un effet saccadé ou imposé produit l'effet inverse.

### III. Performance non négociable

Scores Lighthouse (mobile, réseau simulé) : Performance ≥ 90, Accessibilité ≥ 95,
Best Practices ≥ 95, SEO ≥ 95. LCP < 2,5 s, CLS < 0,1, INP < 200 ms. Toute dépendance
ajoutée DOIT être justifiée par rapport à son poids ; les images DOIVENT être servies en
formats modernes et dimensionnées.

**Rationale** : les recruteurs techniques jugent aussi le site comme une preuve de
compétence ; un portfolio lent contredit son propre message.

### IV. Accessibilité

Conformité WCAG 2.1 AA : contrastes suffisants, navigation complète au clavier, focus
visibles, sémantique HTML correcte, alternatives textuelles. Les choix esthétiques ne
priment JAMAIS sur l'accessibilité — un conflit se résout en retravaillant le design,
pas en dégradant l'accès.

**Rationale** : l'accessibilité est à la fois une exigence professionnelle démontrable et
une condition des scores du Principe III.

### V. Contenu structuré pour l'employeur

L'information DOIT être organisée en catégories explicites — projets personnels, projets
professionnels, expériences — et un visiteur DOIT pouvoir atteindre n'importe quelle
catégorie en une interaction depuis n'importe où. Chaque projet référencé DOIT exposer :
contexte, rôle, technologies, résultat. Le contenu DOIT être séparé de la présentation
(données éditables sans toucher aux composants).

**Rationale** : l'audience cible (recruteurs, employeurs) scanne vite ; la structure
DOIT rendre ce scan efficace, et le contenu DOIT pouvoir évoluer sans refonte.

### VI. Simplicité et maintenabilité

Commencer simple (YAGNI) : pas de backend, de CMS ou d'abstraction tant qu'un besoin réel
ne le justifie pas. Le site DOIT rester déployable comme site statique ou pré-rendu.
Toute complexité ajoutée DOIT être justifiée par écrit dans le plan correspondant.

**Rationale** : un portfolio est maintenu seul, sur du temps libre ; la complexité non
justifiée est le premier risque d'abandon.

## Contraintes & Standards

- Processus spec-driven obligatoire : aucune fonctionnalité n'est codée sans passer par
  `/speckit-specify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-implement`.
- Responsive complet : mobile, tablette, desktop ; le mobile n'est pas une version dégradée.
- SEO de base : métadonnées, Open Graph, sitemap, URLs propres sur le domaine `loweek.dev`.
- Compatibilité : dernières versions des navigateurs evergreen (Chrome, Firefox, Safari, Edge).
- Le choix de stack est décidé dans `/speckit-plan` et DOIT être compatible avec les
  Principes III et VI ; il n'est pas fixé par la présente constitution.
- Gestion de paquets : pnpm. Contrôle de version : git, branche par feature
  (convention Spec Kit `NNN-nom-feature`).

## Workflow de développement

- Chaque feature suit le cycle Spec Kit complet ; `/speckit-clarify` est requis quand la
  spec contient des ambiguïtés identifiées, `/speckit-analyze` avant toute implémentation
  de grande ampleur.
- Toute tâche d'UI est vérifiée visuellement dans le navigateur (rendu, scroll, états
  responsive) avant d'être marquée terminée — pas de validation "sur code seul".
- Les seuils du Principe III sont mesurés avant chaque mise en production ; une régression
  sous les seuils bloque la mise en production.
- Les livrables sont commités par étape logique avec des messages descriptifs.

## Governance

La présente constitution prime sur toute autre pratique du projet. Tout amendement DOIT
être documenté (modification de ce fichier avec Sync Impact Report), versionné selon
SemVer — MAJOR : retrait ou redéfinition incompatible d'un principe ; MINOR : ajout de
principe ou extension matérielle ; PATCH : clarification — et daté. Les revues de spec,
plan et tâches DOIVENT vérifier la conformité aux principes ; toute dérogation DOIT être
justifiée par écrit dans l'artefact concerné. Le propriétaire du projet (Loïc / CaptainLoo)
est l'unique autorité d'amendement.

**Version**: 1.0.0 | **Ratified**: 2026-08-15 | **Last Amended**: 2026-08-15
