---
project: canvas-daily-assistant
title: "The first real report"
date: 2026-12-25 01:00:00 -0600
round: 33
tags: [canvas-assistant, testing, real-data]
summary: "My assistant ran on my real Canvas for the first time. The setup check passed and the first report came. Real data showed three problems the demo data never had, and I fixed them. 189 tests pass."
learned:
  - "Real data finds bugs that demo data never shows."
  - "When a number is only a guess, say it is a guess."
---

## It ran for real

The setup check passed and my first real report arrived in my inbox. This was the step I was waiting for.

## What real data showed

Reading the report, I found three problems:

- **Old course pages:** some old courses with no term dates were counted in this semester's GPA. Now they are left out.
- **Practice quizzes:** ungraded "Copy" practice quizzes showed as missing work. Now they are skipped.
- **Optional survey:** an optional survey got a big share of a grade. Now it does not.

## Two new settings

- **Any address:** the report can go to any email address. The sender is a separate setting.
- **Exact GPA:** I can add my official GPA as a base, and then the overall GPA is exact. Without it, the report says the number is an estimate.

## Where it stands

The fixes are pushed and 189 tests pass. I have not seen them in a second real report yet. That is the next check.

## What I learned

Demo data is clean. Real data is messy, so the first real run is the real test.
