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
cover: ../../../assets/covers/product-tool.svg
confidential: false
date: 2026-08-01
order: 2
---

## Le point de départ

Sur une boutique TCG, chaque sortie de set implique des dizaines de produits :
displays, boosters, caisses, précommandes. La création manuelle multipliait les
incohérences de nommage, les tags oubliés et surtout les écarts de stock entre
la vente à l'unité et la vente en caisse.

## Ce que je construis

Un outil interne relié à l'admin Shopify : création guidée d'un produit avec nom
templaté par marque et type, description générée par IA, variantes unité/caisse
avec coûts, et précommande datée. Le stock des caisses est dérivé du stock
d'unités et recalculé par webhook à chaque commande ou remboursement, avec une
réconciliation automatique toutes les 15 minutes. Le module de réassort
applique une moyenne pondérée des coûts à chaque arrivage.

Projet en cours, développé en collaboration avec un agent IA (Claude), ce qui en
fait aussi un terrain d'expérimentation sur le développement assisté.

## Ce que ça change

- des fiches produits cohérentes, créées en une fraction du temps ;
- plus d'écart entre le stock unité et le stock caisse ;
- des coûts fiables, donc des marges lisibles.
