---
title: RiftMarket.ca
category: perso
context: >-
  No Canadian marketplace existed for Riftbound single cards: players bought
  abroad, with currency fees and customs delays.
role: Design, development and operation of the platform, AI-assisted
technologies:
  - Next.js
  - TypeScript
  - Supabase
  - Stripe Connect
  - Tailwind CSS
outcome: >-
  A marketplace in production at riftmarket.ca: API-synced catalog, listings
  with photos, per-seller carts and Stripe Connect payments with a platform
  commission.
summary: >-
  Canadian marketplace for Riftbound single cards, in production: catalog,
  listings, multi-seller Stripe Connect payments.
cover: ../../../assets/shots/riftmarket-home.png
gallery:
  - ../../../assets/shots/riftmarket-cards.png
links:
  demo: https://riftmarket.ca
confidential: false
date: 2026-05-01
order: 1
---

## A market that did not exist

Riftbound is taking off, but buying a specific card in Canada was an obstacle
course: US or European platforms, currency fees, customs. Selling was even worse:
no structured local channel. I built the missing marketplace: **prices in
Canadian dollars, community rooted in Toronto**.

## Building a marketplace, not a catalog

The hard part of a marketplace is not displaying cards, it is moving money
cleanly between strangers:

- **Stripe Connect** splits every payment between the sellers involved and
  collects the platform commission. No money passes through a personal
  account, compliance handled by Stripe.
- **Per-seller carts**: a buyer ordering from three sellers creates three
  distinct transactions, each with its own shipping.
- **Row Level Security** (Supabase): each seller can only read and edit their
  own listings, enforced at the database level itself.

## The catalog that fills itself

Listing thousands of cards by hand would have killed the project. The catalog
syncs automatically from a reference API (Riftcodex): new sets appear without
data entry, sellers just create their listings on top, photos included.

## In production

The site runs at [riftmarket.ca](https://riftmarket.ca) with its first sellers
and first transactions. Version after version (V1.2 today), it evolves with
community feedback. The same reflex as in ops: ship, measure, fix.
