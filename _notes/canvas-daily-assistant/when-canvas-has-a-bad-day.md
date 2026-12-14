---
project: canvas-daily-assistant
title: "When Canvas has a bad day, and a guide for new users"
date: 2026-12-14 09:40:00 -0600
round: 13
tags: [canvas-assistant, reliability, docs]
summary: "The assistant now keeps going when Canvas is down or slow, and the project has a setup guide so someone else can run it too."
learned:
  - "Real services fail in boring ways: maintenance pages, error replies, limits. Plan for each one."
  - "A good guide answers the question people ask when something stops working."
---

Until now, I mostly tested the happy path: Canvas answers, and everything works. This round was about the other days.

## When Canvas is not OK

The assistant now handles these cases without crashing:

- **A maintenance page** instead of real data.
- **An error reply** from the Canvas API.
- **A page loop**, where the list of results keeps pointing back to pages it already read.
- **A request limit**, when Canvas says "slow down".

The goal is simple: one bad answer from Canvas should not stop my morning email.

## A guide for new users

Other students may want to use this too. So the project now has:

- **A fork guide:** how to copy the project and set it up for your own Canvas.
- **"My schedule stopped":** what to check when the daily run does not happen.
- **Troubleshooting:** common problems and how to fix them.

## What I learned

Writing the guide showed me which steps were not obvious. If I can't explain a step simply, the step is probably too hard.
