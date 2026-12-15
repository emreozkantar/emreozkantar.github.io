---
project: canvas-daily-assistant
title: "When the network has a bad day"
date: 2026-12-15 01:39:00 -0600
round: 31
tags: [canvas-assistant, reliability, testing]
summary: "One hour of making the assistant stronger: it tries again after short network errors, stops cleanly when Canvas is too slow, and a typo in my settings no longer stops the email. 166 tests pass."
learned:
  - "Plan for the bad day, not only the good day."
  - "A small typo should give a warning, not a silent failure."
---

## Network errors

- **One more try:** if Gmail or GitHub does not answer for a moment, the program waits 15 seconds and tries once more. Half answers from Canvas are tried again too.
- **Slow Canvas:** if Canvas does not answer in 5 minutes, the program stops and the next hourly run tries again. Before, GitHub could cut the run at its 10 minute limit without any message.

## Setup mistakes

- **Typos:** a typo in a setting, for example the send time, no longer stops the email. A "Check your setup" box in the email says what to fix.
- **Missing secret:** a missing secret is now reported once a day in an email, not as a failed run every hour.
- **Late send time:** a send time after 23:00 now gives an error right away.

## Smaller fixes

- **Echo360:** the program thought every lesson page was a sign-in page, because the word "lesson" has "sso" inside it. That is fixed, and a page that does not open now skips only that class.
- **Saved state:** the state file is never written half way anymore.
- **Broken transcript:** one broken transcript file no longer hides the grades of the other classes.

## What I learned

Searching for a word inside a longer word can match by accident. "lesson" really does contain "sso".
