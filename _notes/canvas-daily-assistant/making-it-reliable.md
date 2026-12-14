---
project: canvas-daily-assistant
title: "Making it reliable (and finding out a free AI service is gone)"
date: 2026-12-13 12:06:00 -0600
round: 4
tags: [canvas-assistant, reliability, github]
summary: "The 10/10 round: a setup check, retries, a failure email, a phone-friendly email, and a to-do list under every assignment."
learned:
  - "Real APIs fail sometimes. Retry on 'too many requests' and server errors."
  - "If one part breaks, still send the rest of the report."
  - "GitHub Models shut down on July 30, 2026, so check that a free service still exists before you plan around it."
  - "Simple rules can do a lot: description, attachments, rubric and submission type give a good to-do list."
---

I asked: what would make this project a 10/10? This round was about the boring but important parts.

## What changed

- **Setup check.** In GitHub Actions I can pick `check`. It tests my token, my courses, mail and calendar line by line and sends me a test email.
- **Retries.** When Canvas says "too many requests" or has a server error, the program waits and tries again.
- **Partial failure is OK.** If one course doesn't load, I still get the report. If the whole run crashes, I get a "couldn't run today" email and a GitHub issue opens in the repo.
- **Phone first.** Short subject line, exam warning and the top 3 tasks on the first screen, a week view on Sundays.
- **Less is more.** We removed the Teams part. It was hard to set up and gave little value.

## What I learned

I wanted a short AI to-do list under each assignment, using a free GitHub service. It turned out GitHub Models was fully shut down on July 30, 2026. So we made the list with rules instead, from the assignment description, attached files, the rubric and how it is submitted. It costs nothing, needs no key, and my assignments go nowhere. For my music project it gives steps like "open the attached template, pick 8 to 10 songs from 3 decades, write 2 to 3 sentences for each".

40 tests pass now.
