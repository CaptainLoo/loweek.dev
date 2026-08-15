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
  webhooks, restocks at weighted average cost.
summary: >-
  Internal Shopify TCG catalog tool: AI-guided product creation, unit/case
  stock automation, weighted-average-cost restocks.
cover: ../../../assets/covers/product-tool.svg
confidential: false
date: 2026-08-01
order: 2
---

## The starting point

On a TCG store, every set release means dozens of products: displays, boosters,
cases, preorders. Manual creation multiplied naming inconsistencies, forgotten
tags and, above all, stock gaps between unit sales and case sales.

## What I am building

An internal tool connected to the Shopify admin: guided product creation with
brand-and-type name templates, AI-generated descriptions, unit/case variants
with costs, and dated preorders. Case stock is derived from unit stock and
recalculated by webhook on every order or refund, with an automatic
reconciliation every 15 minutes. The restock module applies a weighted average
cost on each arrival.

An ongoing project, built in collaboration with an AI agent (Claude), which
also makes it a testing ground for AI-assisted development.

## What it changes

- consistent product pages, created in a fraction of the time;
- no more drift between unit stock and case stock;
- reliable costs, therefore readable margins.
