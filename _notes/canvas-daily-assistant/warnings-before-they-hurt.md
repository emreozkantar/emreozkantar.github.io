---
project: canvas-daily-assistant
title: "Warnings before they hurt"
date: 2026-12-14 08:25:00 -0600
round: 9
tags: [canvas-assistant, ux, reliability]
summary: "The email now warns me a week before big exams and on busy days, stays quiet on empty days, and stopped showing fake 'new' items."
learned:
  - "A warning is only useful if it comes early enough to change what I do."
  - "No email is better than an empty email."
  - "One bad day of data should not make the next day wrong too."
---

The morning audit fixed bugs. This round was about warnings: telling me early, not on the last day.

## What I added

- **Exam warning:** a big exam shows up one week before, with the score I need on it for an A, B or C.
- **Busy day warning:** if 3 or more things are due on the same day, the email says "start early".
- **Holiday mode:** no email on days with nothing to do. On Sunday a short "all good" email comes instead.
- **Missed work plan:** it now also shows the office hours from the syllabus.
- **Settings:** things like the time zone now live in the repo Variables, not in the code. I also added a `SECURITY.md`.

## A bug I fixed

If one course failed to load for a day, the next day all its assignments looked "new". Now a course that failed is not counted as "seen nothing", so nothing shows up as new by mistake.

## What I learned

The tests went up to 83 and coverage to about 95%. Most of the new tests are for bad days: missing data, a failed course, an empty week.
