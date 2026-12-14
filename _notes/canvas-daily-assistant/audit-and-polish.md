---
project: canvas-daily-assistant
title: "Auditing my own project"
date: 2026-12-14 07:44:00 -0600
round: 8
tags: [canvas-assistant, testing, code-quality]
summary: "A full audit found three real bugs. I also added linting, a proper package and tests on three Python versions."
learned:
  - "An audit finds bugs that new features hide. New Quizzes in Canvas were being read the wrong way."
  - "Paper exams have no online submission, so they must not show up as 'missing'."
  - "Run CI on more than one Python version, plus lint and coverage."
  - "Rounding can lie: a C should never sit next to a number that shows as 80."
---

Today's goal: go through the whole project like a reviewer and close the gaps.

## Bugs the audit found

- **New Quizzes** in Canvas were read the wrong way.
- **Paper exams** looked "missing", because there is nothing to submit online.
- **Some setup mistakes** crashed the program instead of showing a clear message.
- **Rounding:** the what-if table could show a C next to a number that rounded to 80. Now the number and the letter always agree.

## Code quality

- Lint is clean, and the project is now a proper Python package (`pyproject.toml`).
- GitHub Actions runs the tests on 3 Python versions, runs the linter, and measures coverage. Coverage is about 90%.

## What I learned

Adding features feels like progress, but reading your own code again finds real bugs. Each one of these would have shown up on my first real morning with Canvas. The work for today is still going, and The next notes cover the rest of the day.
