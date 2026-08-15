# Feature Specification: Portfolio en ligne loweek.dev

**Feature Branch**: `001-portfolio-loweek-dev`

**Created**: 2026-08-15

**Status**: Draft

**Input**: User description: "Portfolio en ligne loweek.dev : site personnel visuellement impactant et très moderne destiné à de potentiels employeurs. Référence les projets personnels, les projets professionnels et les expériences professionnelles, organisés en catégories bien définies. Navigation ultra moderne, effets de scroll maîtrisés. Chaque projet expose contexte, rôle, technologies, résultat. Contenu séparé de la présentation."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Un recruteur découvre le profil en un coup d'œil (Priority: P1)

Un recruteur ou employeur potentiel arrive sur loweek.dev (souvent depuis un CV, LinkedIn
ou un e-mail). En quelques secondes, il comprend qui est Loïc, ce qu'il fait, et perçoit
immédiatement un niveau de soin visuel qui le distingue des portfolios génériques. Il peut
atteindre n'importe quelle catégorie (projets personnels, projets professionnels,
expériences) en une interaction depuis n'importe quel endroit du site.

**Why this priority**: c'est la raison d'être du site — si la première impression échoue ou
si la navigation ne guide pas le scan rapide du recruteur, le reste n'est jamais vu.

**Independent Test**: ouvrir la page d'accueil sur mobile et desktop ; vérifier qu'en moins
de 10 secondes un visiteur non préparé peut dire qui est Loïc et ce qu'il fait, et
atteindre chacune des trois catégories en une seule interaction.

**Acceptance Scenarios**:

1. **Given** un visiteur qui arrive sur la page d'accueil, **When** la page se charge,
   **Then** l'identité (nom, rôle/titre) et la proposition de valeur sont visibles sans
   aucune interaction.
2. **Given** un visiteur à n'importe quel endroit du site, **When** il utilise le système
   de navigation, **Then** il atteint chacune des catégories (projets perso, projets pro,
   expériences) en une seule interaction.
3. **Given** un visiteur sur mobile, **When** il parcourt la page d'accueil, **Then** le
   contenu et la navigation restent complets et utilisables (pas de version dégradée).

---

### User Story 2 - Explorer les projets par catégorie (Priority: P2)

Le visiteur parcourt les projets, organisés en catégories explicites (personnels /
professionnels). Chaque projet présente de façon structurée : le contexte, le rôle tenu,
les technologies utilisées et le résultat obtenu. Le visiteur peut passer d'une catégorie
à l'autre sans perdre le fil.

**Why this priority**: les projets sont la preuve concrète des compétences — c'est le
contenu que l'audience cible vient chercher juste après la première impression.

**Independent Test**: naviguer vers chaque catégorie de projets et vérifier que chaque
projet affiche les quatre volets (contexte, rôle, technologies, résultat) et que la
catégorie d'appartenance est toujours identifiable.

**Acceptance Scenarios**:

1. **Given** un visiteur dans la section projets, **When** il consulte un projet,
   **Then** il voit le contexte, le rôle, les technologies et le résultat de ce projet.
2. **Given** un visiteur dans une catégorie, **When** il bascule vers l'autre catégorie,
   **Then** la distinction perso/pro est explicite et le changement est immédiat.
3. **Given** un projet dont certaines informations sont confidentielles (projet pro),
   **When** il est affiché, **Then** le projet reste présentable sans divulguer
   d'informations sensibles (client anonymisé si nécessaire).

---

### User Story 3 - Consulter le parcours professionnel (Priority: P3)

Le visiteur consulte les expériences professionnelles de Loïc, présentées de façon
chronologique et scannable : poste, entreprise, période, missions clés et technologies.
Le parcours se lit comme une progression, pas comme une liste plate.

**Why this priority**: complète la crédibilité établie par les projets ; c'est un
réflexe de vérification standard des recruteurs.

**Independent Test**: ouvrir la section expériences et vérifier que chaque expérience
expose poste, entreprise, période et missions, dans un ordre chronologique clair.

**Acceptance Scenarios**:

1. **Given** un visiteur dans la section expériences, **When** il la parcourt, **Then**
   les expériences apparaissent en ordre chronologique avec poste, entreprise, période
   et missions clés.
2. **Given** un visiteur pressé, **When** il scanne la section, **Then** la hiérarchie
   visuelle permet d'identifier les postes et durées sans lire les détails.

---

### User Story 4 - Entrer en contact (Priority: P4)

Convaincu, le visiteur veut contacter Loïc. Depuis n'importe quelle page, un moyen de
contact est accessible et l'action de contact aboutit en moins de trois interactions.

**Why this priority**: c'est la conversion finale du site — mais elle n'a de valeur que
si les étapes précédentes ont convaincu.

**Independent Test**: depuis chaque section du site, déclencher l'action de contact et
vérifier qu'elle aboutit (ouverture du canal de contact) en trois interactions maximum.

**Acceptance Scenarios**:

1. **Given** un visiteur n'importe où sur le site, **When** il cherche à contacter Loïc,
   **Then** un point d'entrée de contact est visible ou accessible en une interaction.
2. **Given** un visiteur sur le point d'entrée de contact, **When** il déclenche l'action,
   **Then** le canal choisi s'ouvre correctement (client e-mail via mailto, ou profil
   LinkedIn/GitHub dans un nouvel onglet).

---

### User Story 5 - Vivre une expérience de navigation marquante (Priority: P5)

Tout au long de sa visite, le visiteur est porté par une expérience de défilement et de
navigation fluide et distinctive : les transitions et effets de scroll orientent la
lecture, renforcent la hiérarchie du contenu et laissent une impression de maîtrise
technique — sans jamais gêner l'accès à l'information.

**Why this priority**: c'est le différenciateur "waouh" voulu — transversal, il amplifie
toutes les autres stories mais ne doit jamais les bloquer.

**Independent Test**: parcourir le site du haut en bas et vérifier la fluidité perçue du
défilement, puis activer la préférence système "réduire les animations" et vérifier que
tout le contenu reste accessible sans animation.

**Acceptance Scenarios**:

1. **Given** un visiteur qui fait défiler une page, **When** les effets de scroll se
   déclenchent, **Then** le défilement reste fluide (pas de saccade perceptible) et le
   contenu reste lisible à tout moment.
2. **Given** un visiteur ayant activé "réduire les animations" dans son système,
   **When** il parcourt le site, **Then** l'intégralité du contenu et de la navigation
   fonctionne sans animation.
3. **Given** un visiteur qui interrompt une animation (scroll rapide, navigation
   directe), **When** il atteint sa cible, **Then** le contenu s'affiche complet, sans
   état intermédiaire cassé.

---

### Edge Cases

- Que se passe-t-il si une catégorie est vide au lancement (ex. peu de projets perso
  publiables) ? La section doit rester présentable ou être masquée proprement.
- Qu'affiche le site sur un très petit écran (< 360 px) ou un très grand écran (> 2560 px) ?
- Que voit un visiteur avec JavaScript désactivé ou en échec de chargement ? Le contenu
  essentiel (identité, projets, expériences, contact) doit rester accessible.
- Que se passe-t-il si un visiteur arrive directement sur une URL profonde (lien partagé
  vers un projet précis) ? La page doit se charger avec son contexte complet.
- Comment le site se comporte-t-il sur une connexion lente (3G) ? Le contenu prioritaire
  doit s'afficher d'abord.
- URL inexistante : une page 404 cohérente avec l'identité visuelle ramène vers l'accueil.
- Traduction manquante : impossible par construction — la parité FR/EN du contenu est
  vérifiée à la compilation ; un contenu sans sa traduction bloque la publication.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Le site MUST présenter dès l'arrivée l'identité de Loïc (nom, rôle) et sa
  proposition de valeur, sans interaction requise.
- **FR-002**: Le site MUST organiser le contenu en trois catégories explicites : projets
  personnels, projets professionnels, expériences professionnelles.
- **FR-003**: Le système de navigation MUST permettre d'atteindre chaque catégorie en une
  interaction depuis n'importe quelle page/section du site.
- **FR-004**: Chaque projet MUST exposer quatre volets : contexte, rôle tenu,
  technologies utilisées, résultat obtenu.
- **FR-005**: Les expériences professionnelles MUST être présentées chronologiquement
  avec poste, entreprise, période et missions clés.
- **FR-006**: Le contenu (projets, expériences, textes) MUST être stocké séparément de la
  présentation, de sorte qu'un ajout ou une modification de contenu ne nécessite aucune
  modification des composants d'affichage.
- **FR-007**: Un moyen de contact MUST être accessible depuis n'importe quelle page en
  une interaction, et aboutir en trois interactions maximum. Le contact se fait par
  liens directs (e-mail, LinkedIn, GitHub) — pas de formulaire intégré.
- **FR-008**: Le site MUST proposer des effets de défilement et transitions qui
  soutiennent la hiérarchie de lecture, et MUST respecter la préférence système de
  réduction des animations (contenu intégralement accessible sans animation).
- **FR-009**: Le site MUST être pleinement utilisable sur mobile, tablette et desktop.
- **FR-010**: Chaque projet et chaque section MUST être accessible via une URL directe
  partageable.
- **FR-011**: Le site MUST afficher une page 404 cohérente avec l'identité visuelle,
  offrant un retour vers l'accueil.
- **FR-012**: Le site MUST être référençable (métadonnées, partage social avec aperçu
  correct) sur le domaine loweek.dev.
- **FR-013**: Le contenu du site MUST être disponible en français et en anglais, avec un
  sélecteur de langue accessible depuis tout le site. La langue initiale est déterminée
  par la préférence du navigateur ; chaque page existe dans les deux langues avec une
  URL propre à chaque langue.
- **FR-014**: Chaque catégorie de projets MUST présenter des cartes résumées, et chaque
  projet MUST disposer d'une page d'étude de cas dédiée (contexte, rôle, technologies,
  résultat, visuels) accessible depuis sa carte et via une URL directe partageable.

### Key Entities

- **Projet** : réalisation référencée ; attributs — titre, catégorie (perso | pro),
  contexte, rôle, technologies, résultat, visuels, liens (démo, code source si public),
  indicateur de confidentialité, ordre d'affichage.
- **Expérience** : étape du parcours professionnel ; attributs — poste, entreprise,
  période (début/fin), missions clés, technologies, lien éventuel vers des projets
  associés.
- **Profil** : identité du propriétaire ; attributs — nom, titre/rôle, proposition de
  valeur, photo/avatar éventuel, canaux de contact (e-mail, LinkedIn, GitHub…).
- **Catégorie** : regroupement de contenu (projets perso, projets pro, expériences) ;
  attributs — libellé, description courte, ordre.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un visiteur non préparé peut dire qui est Loïc et ce qu'il fait en moins de
  10 secondes après l'arrivée sur le site.
- **SC-002**: Depuis n'importe quel endroit du site, chaque catégorie est atteignable en
  1 interaction ; l'action de contact aboutit en 3 interactions maximum.
- **SC-003**: 100 % des projets publiés exposent les quatre volets (contexte, rôle,
  technologies, résultat).
- **SC-004**: Le contenu prioritaire de la page d'accueil est visible en moins de 2,5 s
  sur mobile en connexion simulée lente (cohérent avec la constitution, Principe III).
- **SC-005**: Le défilement reste fluide de bout en bout (aucune saccade perceptible lors
  d'un parcours complet) et 100 % du contenu reste accessible avec les animations
  désactivées.
- **SC-006**: Ajouter un nouveau projet ou une nouvelle expérience ne demande que l'ajout
  de contenu (aucune modification de composant de présentation).
- **SC-007**: Le site est pleinement utilisable au clavier seul et conforme WCAG 2.1 AA
  (constitution, Principe IV).
- **SC-008**: Lors d'un partage sur un réseau social ou une messagerie, l'aperçu du lien
  affiche un titre, une description et un visuel corrects.

## Assumptions

- L'audience principale est constituée de recruteurs et d'employeurs potentiels
  (techniques et non techniques) consultant depuis mobile ou desktop.
- Le site est un site vitrine sans authentification, sans espace membre et sans backend
  applicatif (constitution, Principe VI).
- Le contenu initial (projets, expériences, textes) sera fourni par Loïc pendant la
  phase d'implémentation ; la structure doit fonctionner même avec peu de contenu au
  lancement.
- Le domaine loweek.dev n'est pas encore acquis ; l'hébergement sera choisi plus tard.
  Le site doit rester déployable comme site statique ou pré-rendu.
- Les projets professionnels confidentiels seront anonymisés par le propriétaire au
  moment de la rédaction du contenu.
- Le contenu est rédigé par Loïc dans les deux langues (FR et EN) ; pas de traduction
  automatique.
- Un seul propriétaire/éditeur du contenu : Loïc. Pas de gestion multi-utilisateurs.
