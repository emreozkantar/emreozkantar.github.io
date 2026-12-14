---
layout: post
title: "Starting my Canvas assistant"
date: 2026-12-13 12:00:00 -0600
no_time: true
tags: [canvas-assistant, python]
summary: "I started a project I will really use: a Python tool that reads my Canvas every morning and emails me what to do today."
learned:
  - "Canvas has an API, and one access token is enough."
  - "Real APIs fail sometimes. Retry, and still send the rest of the report."
  - "A good what-if changes one thing and keeps everything else the same."
  - "Never hide something that is due today, even to keep a list short."
---

Today I started a big project for myself: an assistant that reads my UTA Canvas and tells me what to do every morning.

## What I built today

- **The idea:** not a homework clone, but a tool I will use every day.
- **First version:** a morning email, a calendar file that works in Apple and Google Calendar, 18 tests, and my first private repo.
- **Reliability:** a setup check, retries, a failure email, and a to-do list under every assignment.
- **Grades:** what-if tables, like "what if I get a 70 on the final?", and "drop the lowest N" rules from Canvas.
- **Small details:** the course name comes first, and everything due today is always shown.

## What I learned

The best thing today was finding out how much a simple rule can do. Canvas already knows the due date, the points and the group weights. My job is to put them in the right order and say it simply.

The full story, step by step, is in the [Canvas Daily Assistant build log](/projects/canvas-daily-assistant/).
