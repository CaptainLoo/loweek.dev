---
title: RiftMarket.ca
category: perso
context: >-
  Aucune place de marché canadienne n'existait pour les cartes à l'unité de
  Riftbound : les joueurs achetaient à l'étranger, avec frais de change et
  délais de douane.
role: Conception, développement et exploitation de la plateforme, assisté par IA
technologies:
  - Next.js
  - TypeScript
  - Supabase
  - Stripe Connect
  - Tailwind CSS
outcome: >-
  Une place de marché en production sur riftmarket.ca : catalogue synchronisé
  par API, annonces avec photos, paniers par vendeur et paiements Stripe
  Connect avec commission de plateforme.
summary: >-
  Place de marché canadienne pour les cartes Riftbound à l'unité, en
  production : catalogue, annonces, paiements multi-vendeurs Stripe Connect.
cover: ../../../assets/shots/riftmarket-home.png
gallery:
  - ../../../assets/shots/riftmarket-cards.png
links:
  demo: https://riftmarket.ca
confidential: false
date: 2026-05-01
order: 1
---

## Un marché qui n'existait pas

Riftbound décolle, mais acheter une carte précise au Canada relevait du
parcours du combattant : plateformes américaines ou européennes, frais de
change, douane. Vendre était pire encore : aucun canal local structuré. J'ai construit
la place qui manquait : **prix en dollars canadiens, communauté enracinée à
Toronto**.

## Construire une place de marché, pas un catalogue

La difficulté d'une marketplace n'est pas d'afficher des cartes, c'est de
faire circuler l'argent proprement entre inconnus :

- **Stripe Connect** répartit chaque paiement entre les vendeurs concernés et
  prélève la commission de la plateforme. Aucun argent ne transite par un
  compte personnel, conformité gérée par Stripe.
- **Paniers par vendeur** : un acheteur qui commande chez trois vendeurs crée
  trois transactions distinctes, chacune avec son expédition.
- **Row Level Security** (Supabase) : chaque vendeur ne peut lire et modifier
  que ses propres annonces, garanti au niveau de la base elle-même.

## Le catalogue qui se remplit tout seul

Référencer des milliers de cartes à la main aurait tué le projet. Le catalogue
se synchronise automatiquement depuis une API de référence (Riftcodex) : les
nouveaux sets apparaissent sans saisie, les vendeurs n'ont qu'à créer leurs
annonces dessus, photos à l'appui.

## En production

Le site tourne sur [riftmarket.ca](https://riftmarket.ca) avec ses premiers
vendeurs et ses premières transactions. Version après version (V1.2
aujourd'hui), il évolue au rythme des retours de la communauté. Le même
réflexe qu'en ops : livrer, mesurer, corriger.
