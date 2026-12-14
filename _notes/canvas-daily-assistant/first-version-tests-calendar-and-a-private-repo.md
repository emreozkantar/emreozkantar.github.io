---
project: canvas-daily-assistant
title: "First version: 18 tests, a real calendar file, and my first private repo"
date: 2026-12-13 11:45:00 -0600
round: 2
tags: [canvas-assistant, python, github]
summary: "The first working version reads sample Canvas data, sends a morning email and makes a calendar that works in Apple and Google Calendar."
learned:
  - "A calendar file that works everywhere has to follow the iCalendar standard (RFC 5545)."
  - "Google refreshes subscribed calendars only every 8 to 24 hours."
  - "Secrets go in GitHub Actions secrets, never in the code."
  - "You can test email and API code with fake servers, no real account needed."
---

The first version is done. It reads assignments, grades and announcements from Canvas, ranks the work, and builds two things: a morning email and a `.ics` calendar.

The email starts with missed and late work. Then it shows what to start today, and for each task something like "14% of your grade, a 0 makes it a D, full points makes it an A".

## What I learned

- **Calendars have a standard.** To work in both Apple Calendar and Google Calendar, the file must follow iCalendar (RFC 5545). We checked the file with a real calendar parser.
- **Subscriptions are slow on Google.** Google refreshes a subscribed calendar every 8 to 24 hours. The email is always up to date, so the email is the main thing.
- **Testing without accounts.** I can't give my real Canvas token to a test. So the 18 tests use sample Canvas data and fake Canvas, Gmail and gist servers.
- **GitHub permissions.** Claude couldn't create a repo in my account, so I created an empty private repo myself and gave the Claude GitHub App access to it. Then the code was pushed.
- **Secrets stay secret.** The Canvas token and mail password never go into the repo. I add them as GitHub Actions secrets. If you ever paste a token somewhere, delete it and make a new one.

GitHub Actions runs it every morning and uses about 30 minutes a month, so it stays in the free plan.
