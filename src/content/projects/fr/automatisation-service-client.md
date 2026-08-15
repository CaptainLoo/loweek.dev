---
title: Automatisation du service client
category: pro
context: >-
  Chez Banana Games & Hobby, les demandes clients arrivaient par cinq canaux
  séparés : e-mail, Gmail, Shopify Inbox, Instagram et Discord. Une dizaine de
  messages par canal chaque jour, sans personne dédiée au service client.
role: Conception et mise en place du workflow de bout en bout
technologies:
  - API
  - Shopify Flow
  - Agent IA
  - Slack
outcome: >-
  Environ 50 messages par jour centralisés dans une seule file Slack, traités
  sans poste dédié : gain de temps considérable et délai de réponse
  drastiquement réduit, avec supervision humaine maintenue.
summary: >-
  Cinq canaux clients centralisés par API, Shopify Flow et agent IA dans une
  file Slack unique : ~50 messages/jour traités sans personne dédiée.
cover: ../../../assets/covers/automatisation-service-client.png
confidential: false
date: 2026-03-01
order: 1
---

## Cinq boîtes de réception, zéro visibilité

Une boutique TCG à fort volume reçoit des demandes partout où vivent ses
clients : l'e-mail du site, une boîte Gmail, Shopify Inbox, les DM Instagram et
le serveur Discord de la communauté. Une dizaine de messages par canal et par
jour, soit une cinquantaine au total — sans personne dédiée au service client.
Chaque canal avait son onglet, ses oublis et son délai. Les urgences
(commande bloquée, précommande à modifier) attendaient derrière des questions
générales.

## Le circuit

![Schéma du workflow : cinq canaux captés par API et Shopify Flow, structurés par un agent IA, centralisés dans une file Slack unique avec supervision humaine](../../../assets/diagrams/workflow-service-client.svg)

Des connexions API et Shopify Flow captent chaque message et chaque événement
de commande à la source. Un agent IA les trie et les structure : qui écrit,
sur quel canal, à propos de quelle commande, avec quel niveau d'urgence. Tout
atterrit dans un canal Slack unique, lisible par toute l'équipe, là où elle
travaille déjà.

## Les choix qui comptent

- **Slack plutôt qu'un helpdesk payant.** L'équipe vivait déjà dans Slack ;
  ajouter un outil de ticketing aurait déplacé le problème (un canal de plus)
  et ajouté un abonnement. La file unique réutilise l'existant.
- **L'IA prépare, l'humain décide.** L'agent structure et priorise, mais
  aucune réponse ne part sans validation humaine. Sur une clientèle de
  passionnés, le ton compte autant que la réponse.
- **Les événements de commande comme les messages.** Un remboursement ou une
  livraison en retard entre dans la même file qu'un DM : le contexte complet
  est au même endroit au moment de répondre.

## Le résultat

Une cinquantaine de messages par jour sont traités sans poste dédié au service
client. Le tri manuel a disparu, le délai de réponse a été drastiquement
réduit, et plus aucune demande ne se perd dans un onglet oublié.
