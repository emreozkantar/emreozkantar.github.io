---
title: "Canvas Daily Assistant"
subtitle: "An assistant that reads my Canvas and tells me what to do every morning"
order: 1
status: Active
started: 2026-12-13
role: "Solo project, built with Claude"
stack: [Python, Canvas API, GitHub Actions, iCalendar, unittest]
til_tag: canvas-assistant
key: canvas-daily-assistant
summary: "A Python tool that runs every morning on GitHub Actions, reads my UTA Canvas, and emails me a plan for the day with grades, to-do steps and a calendar."
---

## The problem

During the semester my work is spread over many Canvas courses. Every morning I had to open each course and find out what is due, what is important, and what a bad score would do to my grade. I wanted to open my email and just see: **today, do this.**

## What it does

Every morning it reads my Canvas and sends me one email:

- **Due today:** everything due today, never cut, even on a five-assignment day.
- **Start next:** up to 3 tasks to start, ranked by grade weight, due date and size.
- **A to-do list for each task**, made from the assignment page, its files, the rubric and how it is submitted.
- **Grade impact** on every task, like "20% of grade, a 0 makes it a D, full points makes it a B".
- **What-if tables** for the big items left, the average I need for an A, B or C, and my GPA on the UTA scale.
- **Course rules:** it reads Canvas "drop the lowest N" rules and tells me when a 0 costs almost nothing.
- **Missed work plan:** submit now or email the professor, with a ready email I can copy. It never sends anything for me.

It also builds a calendar file that I can subscribe to in Apple Calendar and Google Calendar.

## How it works

- **Python, no extra packages at runtime.** I started in Java, then switched, because email, JSON and calendar files are much shorter in Python.
- **Canvas API with a token.** My Canvas login needs a PIN or SMS code, but the program doesn't log in like a person. It uses an access token that I create once.
- **GitHub Actions** runs it every morning for free. The token and mail password are Actions secrets, never in the code.
- **Small modules:** reading Canvas, planning the day, grades, course rules, to-do steps, the report, and sending.
- **Rules instead of AI.** The free GitHub AI service I wanted to use was shut down in July 2026, so the to-do lists come from simple rules. No key, no cost, and my assignments go nowhere.
- **Tests with fake servers.** Sample Canvas data, plus small fake Canvas, mail and gist servers, so tests never touch real accounts. CI runs the tests on 4 Python versions (3.11 to 3.14), with a lint check and a coverage report.

## Hard parts

- **Never hide what matters.** The first version showed only the top few tasks. On a finals day that can hide something due today, so "Due today" now shows everything.
- **Grades are tricky.** Dropped grades, rounding, exams with nothing to submit online, Canvas New Quizzes: each one gave a wrong answer at first and needed a fix and a test.
- **Knowing when not to guess.** If a rule is only in a PDF syllabus, the email says "check the syllabus" instead of guessing.

## Status

The code is in a private GitHub repo and works with the sample data. The next step is mine: add my Canvas token as a secret and run the setup check, so it can run on my real courses. Some parts are not tested live yet: my real Canvas, sending from Gmail, and the calendar subscriptions.

The full story, step by step, is in the build log below.
