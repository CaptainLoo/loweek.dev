---
title: Product Tool
category: pro
context: >-
  Creating and maintaining hundreds of TCG products on Shopify by hand:
  inconsistent names, forgotten tags, unit/case stock drifting apart,
  approximate costs at every restock.
role: Design and development of the tool, ongoing, AI-assisted
technologies:
  - TypeScript
  - Fastify
  - React
  - SQLite
  - Shopify API
  - Claude API
outcome: >-
  An internal tool that industrializes the catalog: guided creation with
  AI-generated descriptions, case stock automatically derived from units via
  webhooks, restocks at weighted average cost, and a full preorder module
  (allocations, holds, FIFO reception).
summary: >-
  Internal Shopify TCG catalog tool: AI-guided product creation, unit/case
  stock automation, weighted-average-cost restocks.
cover: ../../../assets/shots/product-tool-create.png
gallery:
  - ../../../assets/shots/product-tool-unitcase.png
  - ../../../assets/shots/product-tool-restock.png
confidential: false
date: 2026-08-01
order: 2
---

## The problem of the same product sold twice

On a TCG store, every set release adds dozens of products: boosters, displays,
cases, preorders. And the classic trap: the same carton sells **by the unit**
and **by the case**. Two variants, one physical stock. Managed by hand, they
always end up diverging, all the way to overselling.

## The rule that rules everything

The core of the tool fits in one line: `cases = ⌊units ÷ units per case⌋ − 1`.
Case stock is **derived** from unit stock, never typed in. The "−1" keeps one
case in reserve so a customer cannot buy the last case while another buys the
last units. Selling a case also decrements the units it contains.

Three mechanisms defend that rule: a **webhook** recalculates on every order,
refund or manual stock edit; an **automatic reconciliation** sweeps every 15
minutes behind missed webhooks; a "Resync all" button to take back control.

## The preorder module

The most recent build, and the most useful feature in a TCG store, where
every major release is played out in preorders:

- **Allocation as stock**: the quantity confirmed by the distributor becomes
  the sellable stock. Once the allocation is sold, sales stop by themselves:
  overselling a preorder becomes impossible.
- **Impossible to ship too early**: every order containing a preorder line is
  automatically put on _fulfillment hold_ in Shopify.
- **FIFO reception**: when stock arrives, received units cover pending orders
  from oldest to newest; fully covered orders are released, partial receptions
  wait for the remainder, and any surplus becomes sellable stock.
- **Automatic release**: once the allocation is fully received, the
  "PREORDER" suffix and tag disappear from the product, with no intervention.

Every step is written to the database before calling Shopify, with a recovery
sweep: the process survives a crash and can be replayed safely.

## What else the tool industrializes

- **Guided creation**: names built from three-level templates (product type →
  brand → global), automatic tags, AI-written descriptions (Claude), unit/case
  variants with costs, dated preorders.
- **Weighted-average-cost restocks**: every shipment updates the real cost of
  stock, and displayed margins become trustworthy again.
- **Import**: pasting an admin or storefront link is enough to bring an
  existing product under management.

## Where it stands

The tool runs internally on the store's catalog. It is built in collaboration
with an AI agent (Claude Code), which also makes it a testing ground for
AI-assisted development: specs first, the agent implements, I validate on the
real catalog.
