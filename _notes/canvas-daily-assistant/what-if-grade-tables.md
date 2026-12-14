---
project: canvas-daily-assistant
title: "What if I get a 70 on the final?"
date: 2026-12-13 11:50:00 -0600
round: 3
tags: [canvas-assistant, grades]
summary: "I added grade scenarios: for the biggest items left, what happens to my course grade with 100, 90, 80, 70, 60 or 0."
learned:
  - "A good what-if changes one thing and keeps everything else the same."
  - "Two places that calculate the same number should use the same function."
---

During finals the real question is not "what is my grade now?". It is "what happens if the final goes badly?". So this round added grade scenarios to the morning email.

For every course the email now shows:

- **A table** for the 3 biggest items left (like a final or a big project): my end-of-semester grade and letter if I score 100, 90, 80, 70, 60 or 0.
- **The big picture:** my final letter if everything left goes well (90%), average (75%) or badly (55%).
- **What I need:** the average I need on everything left for an A, B or C, or "not possible" / "already safe".

In the sample data, a 70 on the CSE 3318 final gives 80.5 (B), a 60 gives 77.9 (C), and a 0 gives 62.1 (D). Seeing it like that is much clearer than a percentage.

## What I learned

- **Change one thing at a time.** Each row changes only that one item. Everything else stays at my current score, so the table is easy to trust.
- **One source of truth.** The task list had its own "if you get 0" math. We moved it to the same end-of-semester logic as the tables, so the numbers always match.

21 tests pass after this round.
