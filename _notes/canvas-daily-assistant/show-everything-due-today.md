---
project: canvas-daily-assistant
title: "If five things are due today, show all five"
date: 2026-12-13 12:27:00 -0600
round: 7
tags: [canvas-assistant, ux]
summary: "I split the top of the email into 'Due today' (everything) and 'Start next' (up to 3)."
learned:
  - "Never hide something that is due today, even to keep a list short."
  - "Make long days shorter by making the less urgent part smaller, not by cutting the urgent part."
---

I noticed a problem: the email showed only the top few tasks. But during finals, five things can be due on the same day, and the email must never hide one of them.

## What changed

- **Due today:** every task due today, ordered by importance, each with its steps. Nothing is cut.
- **Start next:** up to 3 tasks to start after that. Tomorrow's tasks come first, and the biggest task is always there.
- **Busy days:** with 4 or more tasks due today, "Start next" becomes one line per task, so the email stays short.
- **Subject line:** it counts everything, like `CSE 3318 · Quiz 5 today +4 more due today`.

## What I learned

When a list gets too long, shrink the part that can wait, not the part that can't. I also added a test for the "five things due today" case, so it can never break quietly. 50 tests pass.
