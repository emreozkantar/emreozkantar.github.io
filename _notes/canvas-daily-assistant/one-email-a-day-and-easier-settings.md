---
project: canvas-daily-assistant
title: "One email a day and easier settings"
date: 2026-12-15 02:07:00 -0600
round: 32
tags: [canvas-assistant, settings, testing]
summary: "A run I start by hand now counts as the day's email, and the settings accept the way I really type them, like 7.30, tue or Texas. 168 tests pass."
learned:
  - "Settings should accept what people really type."
---

## No double email

If I run the workflow by hand after the send time, that email counts as the day's email. The hourly run does not send a second one that day.

## Easier settings

- **SEND_TIME:** times with a dot, like `7.30` or `21.45`, work now.
- **WEEK_DAY:** short day names like `tue` work.
- **TIMEZONE:** everyday names like `Texas` or `Turkey` work.
- **GIST_ID:** the full gist link works too, not only the id.

## Where it stands

All 168 tests pass and the code is on GitHub. It has not run on my real Canvas yet. The next step is mine: add the three secrets and run the setup check.

## What I learned

The best fix for a user mistake is often to accept what the user meant.
