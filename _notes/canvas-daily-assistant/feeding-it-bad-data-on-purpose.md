---
project: canvas-daily-assistant
title: "Feeding it bad data on purpose"
date: 2026-12-14 10:10:00 -0600
round: 17
tags: [canvas-assistant, testing]
summary: "I tested the assistant with broken data so one strange item can't stop the whole email, and fixed a small label in the demo email."
learned:
  - "One bad item should never break the whole report."
  - "Reading your output like a user finds bugs that tests don't."
---

This round I tried to break my own project.

## Broken data

I gave it a strange To-Do, a strange calendar event and a strange comment. Before, one of them could stop the whole run. Now it skips the bad item and the rest of the email still arrives.

## Reading the demo email again

I read the `--demo` email from top to bottom like a new user. The "<1 h" time label was wrong, so I fixed it and added a test for it.

## Tests this week

The Monday test list now also includes a quiz that was only announced in the course. The example screenshot was updated too.

## What I learned

Tests check what I thought of. Bad data checks what I didn't.
