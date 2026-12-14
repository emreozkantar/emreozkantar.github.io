---
project: canvas-daily-assistant
title: "Tests this week"
date: 2026-12-14 08:49:00 -0600
round: 10
tags: [canvas-assistant, grades, testing]
summary: "Every Monday the email now starts with a list of the week's exams, tests and quizzes. I also made sure strange Canvas data can't crash it."
learned:
  - "A weekly view helps me plan. A daily view helps me act. I need both."
  - "Show what matters most in bold, not everything in bold."
  - "Feed your program random broken data and see if it survives."
---

I asked for one more thing in the report: once a week, tell me which important tests are coming.

## What I added

- **Tests this week:** every Monday, a box at the top lists all exams, tests and quizzes in the next 7 days, in date order, with the course, day and time.
- **The important ones are bold:** if a test is 10% or more of the grade, it is bold. Next to it is how much it counts and what score I need for my target letter.
- **Left out:** practice quizzes and surveys.
- **Different day:** I can move it from Monday to another day, or turn it off.

## Edge cases

- Courses where I'm a TA, and next semester's courses, are now kept out of my grades.
- I ran the program on 100 sets of broken or half-empty Canvas data. It never crashed.

The project now has 92 tests, and all of them pass.

## What I learned

A list for the whole week changes how I plan Monday. I stop asking "what is due today" and start asking "what should I start today".
