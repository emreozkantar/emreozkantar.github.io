---
project: canvas-daily-assistant
title: "Reading course rules: dropped grades and missed work"
date: 2026-12-13 12:18:00 -0600
round: 6
tags: [canvas-assistant, grades]
summary: "The assistant now reads 'drop the lowest N' rules from Canvas, tells me when a task is safe to skip, and makes a plan for missed work."
learned:
  - "Canvas can drop the lowest N grades in a group, and you can calculate the real cost of a 0."
  - "If a rule is only in a PDF syllabus, don't guess. Say 'check the syllabus'."
  - "A program can prepare an email for you without sending it."
---

## Can I skip this one?

Some classes drop your lowest grades. Canvas stores this as a rule like "drop the lowest 2 labs". The assistant now uses my real grades to calculate what a 0 would cost. If it is less than half a point on my course grade, it adds a "can skip" note. In the sample data: *CSE 2312 Lab 10: can skip, Canvas drops your 2 lowest labs, so a 0 here costs about 0.3 points.* When my drops are used up, the note goes away. Skippable tasks also move down in the list.

## Missed work

For every missed assignment there is now a short plan. If Canvas still accepts it, the plan says "upload it now". If not, it says "email your professor" and quotes the late rule from the syllabus page. Under that is a simple email draft with the course, the assignment and the professor's name. The program never sends it. I copy it and send it myself.

## What I learned

- **Real data beats rules of thumb.** "Drop lowest 2" means different things depending on my other grades. Calculating it is better than guessing.
- **Know when not to guess.** When the syllabus is a PDF or the rule isn't clear, the honest answer is "check the syllabus".
- **Lock date vs due date.** Canvas has both. The lock date decides if I can still submit.

49 tests pass.
