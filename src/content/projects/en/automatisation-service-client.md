---
title: Customer service automation
category: pro
context: >-
  At Banana Games & Hobby, customer requests came through five separate
  channels: email, Gmail, Shopify Inbox, Instagram and Discord. About ten
  messages per channel every day, with no dedicated support person.
role: End-to-end design and rollout of the workflow
technologies:
  - APIs
  - Shopify Flow
  - AI agent
  - Slack
outcome: >-
  Around 50 messages a day centralized into a single Slack queue, handled
  without a dedicated role: considerable time saved and response time
  drastically reduced, with human oversight maintained.
summary: >-
  Five customer channels centralized through APIs, Shopify Flow and an AI
  agent into one Slack queue: ~50 messages/day handled with no dedicated role.
cover: ../../../assets/covers/automatisation-service-client.png
confidential: false
date: 2026-03-01
order: 1
---

## Five inboxes, zero visibility

A high-volume TCG store gets requests wherever its customers live: the
website email, a Gmail inbox, Shopify Inbox, Instagram DMs and the community
Discord server. About ten messages per channel per day, fifty in total — with
no one dedicated to customer service. Each channel had its own tab, its own
misses, its own delay. Urgent cases (a blocked order, a preorder to modify)
waited behind general questions.

## The circuit

![Workflow diagram: five channels captured by APIs and Shopify Flow, structured by an AI agent, centralized into a single Slack queue with human oversight](../../../assets/diagrams/workflow-service-client-en.svg)

API connections and Shopify Flow capture every message and every order event
at the source. An AI agent sorts and structures them: who is writing, on which
channel, about which order, with what level of urgency. Everything lands in a
single Slack channel, readable by the whole team, where they already work.

## The choices that matter

- **Slack over a paid helpdesk.** The team already lived in Slack; adding a
  ticketing tool would have moved the problem (one more channel) and added a
  subscription. The single queue reuses what exists.
- **AI prepares, humans decide.** The agent structures and prioritizes, but no
  reply leaves without human validation. With a community of enthusiasts, tone
  matters as much as the answer.
- **Order events treated like messages.** A refund or a late delivery enters
  the same queue as a DM: the full context sits in one place at the moment of
  replying.

## The result

About fifty messages a day are handled without a dedicated support role.
Manual triage is gone, response time dropped drastically, and no request gets
lost in a forgotten tab anymore.
