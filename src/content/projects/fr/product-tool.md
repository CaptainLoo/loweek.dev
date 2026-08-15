---
title: Product Tool
category: pro
context: >-
  Créer et maintenir des centaines de produits TCG sur Shopify à la main :
  noms incohérents, tags oubliés, stocks unité/caisse désynchronisés, coûts
  approximatifs à chaque réassort.
role: Conception et développement de l'outil, en cours, assisté par IA
technologies:
  - TypeScript
  - Fastify
  - React
  - SQLite
  - API Shopify
  - API Claude
outcome: >-
  Un outil interne qui industrialise le catalogue : création guidée avec
  descriptions générées par IA, stock des caisses dérivé automatiquement des
  unités par webhooks, réassorts à coût moyen pondéré.
summary: >-
  Outil interne de gestion du catalogue TCG Shopify : création guidée par IA,
  automatisation stock unité/caisse, réassorts au coût moyen pondéré.
cover: ../../../assets/shots/product-tool-create.png
gallery:
  - ../../../assets/shots/product-tool-unitcase.png
  - ../../../assets/shots/product-tool-restock.png
confidential: false
date: 2026-08-01
order: 2
---

## Le problème du même produit vendu deux fois

Sur une boutique TCG, chaque sortie de set ajoute des dizaines de produits :
boosters, displays, caisses, précommandes. Et le piège classique : le même
carton se vend **à l'unité** et **en caisse**. Deux variantes, un seul stock
physique — gérées à la main, elles finissent toujours par diverger, jusqu'à la
survente.

## La règle qui règle tout

Le cœur de l'outil tient en une ligne : `caisses = ⌊unités ÷ unités par
caisse⌋ − 1`. Le stock des caisses est **dérivé** du stock d'unités, jamais
saisi. Le « −1 » garde une caisse en réserve pour qu'un client ne puisse pas
acheter la dernière caisse pendant qu'un autre achète les dernières unités.
Vendre une caisse décrémente aussi les unités qu'elle contient.

Trois mécanismes défendent cette règle : un **webhook** recalcule à chaque
commande, remboursement ou modification manuelle ; une **réconciliation
automatique** repasse toutes les 15 minutes derrière les webhooks manqués ;
un bouton « Resync all » pour reprendre la main.

## Ce que l'outil industrialise d'autre

- **Création guidée** : nom construit par templates à trois niveaux (type de
  produit → marque → global), tags automatiques, description rédigée par IA
  (Claude), variantes unité/caisse avec coûts, précommande datée.
- **Réassorts au coût moyen pondéré** : chaque arrivage met à jour le coût
  réel du stock — les marges affichées redeviennent fiables.
- **Import** : coller un lien admin ou storefront suffit pour placer un
  produit existant sous gestion.

## Où ça en est

L'outil tourne en interne sur le catalogue de la boutique. Il est développé en
collaboration avec un agent IA (Claude Code), ce qui en fait aussi un terrain
d'expérimentation sur le développement assisté : specs d'abord, l'agent
implémente, je valide sur le vrai catalogue.
