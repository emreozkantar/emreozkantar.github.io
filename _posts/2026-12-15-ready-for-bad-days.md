---
layout: post
title: "Getting my Canvas assistant ready for bad days"
date: 2026-12-15 04:50:00 -0600
no_time: true
tags: [canvas-assistant, website]
summary: "I made my Canvas assistant stronger against network errors and setup typos, and made its settings easier to type."
learned:
  - "Plan for the bad day, not only the good day."
  - "Searching for a word inside another word can match by accident."
  - "Settings should accept what people really type."
---

Today was about the days when things go wrong.

## Canvas assistant

- **Network errors:** the program tries once more after a short error, and stops cleanly if Canvas is too slow.
- **Typos:** a mistake in my settings no longer stops the email. A "Check your setup" box tells me what to fix.
- **A funny bug:** every Echo360 lesson page looked like a sign-in page, because "lesson" has "sso" inside it.
- **One email a day:** a run I start by hand now counts as the day's email.
- **Easier settings:** `7.30`, `tue`, `Texas` and a full gist link all work now.
- **Tests:** 168 tests pass. The real run on my Canvas is the next step.

The full story is in the [Canvas build log](/projects/canvas-daily-assistant/).

## This website

I removed the thin color line on top of the project cards. The cards look calmer without it.

I also fixed one line on my home page. It now says I write Python, Java, C and ARM assembly.
