---
project: canvas-daily-assistant
title: "Last checks before the real run"
date: 2026-12-14 12:33:00 -0600
round: 30
tags: [canvas-assistant, testing, security]
summary: "Old calendar reminders are no longer added, the daily pace says when it counts extra work, and the final checks passed: 151 tests on a clean copy, random-data tests clean, no secrets in the code."
learned:
  - "Test on a clean copy, not only on the folder you worked in all day."
  - "Before you share code, search it for secrets."
---

## Small fixes

- **No old reminders:** a calendar reminder whose time has already passed is not added anymore, so my phone does not show old alerts.
- **Honest pace:** the daily pace line now says so when it also counts work that is not on today's list.
- **Late points in the grade:** the email can say how much a late penalty changes the course grade, for example "5 of its 50 points, about 0.8 points".

## The final checks

- All 151 tests passed on a fresh copy of the project.
- The random broken-data tests were clean.
- A search for secrets, like tokens or passwords, found none in the code.

## What is left

The code is ready. My next step is to add the three secrets in GitHub Actions and run the setup check. Some parts are not tried on my real Canvas yet, like quiz retake rules, class averages and the different ways teachers write late rules.

## What I learned

A project is not done when the features are done. It is done when it passes on a clean copy and is safe to run.
