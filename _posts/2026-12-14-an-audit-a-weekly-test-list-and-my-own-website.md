---
layout: post
title: "An audit, a weekly test list, and my own website"
date: 2026-12-14 08:00:00 -0600
no_time: true
tags: [canvas-assistant, website]
summary: "I reviewed my Canvas assistant like a stranger and fixed real bugs, made it stronger for bad days, and built this website with a daily coding question."
learned:
  - "Reading your own code again finds bugs that new features hide."
  - "A warning is only useful if it comes early enough to change what I do."
  - "When something is too long, add a summary on top before you delete anything."
  - "One bad item should never break the whole report."
  - "Removing something that doesn't work is also a good decision."
  - "A site people come back to needs something new every day, even something small."
---

Today had two big parts: making my Canvas assistant better, and building this site.

## Canvas assistant

- **Audit:** I went through the whole project like a reviewer. It found real bugs, like paper exams showing as "missing".
- **Early warnings:** big exams one week before, and a warning on busy days.
- **Tests this week:** every Monday the email starts with the week's exams and quizzes.
- **More from Canvas:** unread messages, new comments on my work, peer reviews and a daily pace.
- **Too long:** the email got long, so I kept all of it and added an "At a glance" box on top.
- **Bad days:** it now keeps going when Canvas shows a maintenance page, sends an error or asks me to slow down.
- **No surprises:** timed quiz rules show before I start, and work I need to redo comes back as a task.
- **Canvas traps:** locked modules, one-try uploads and "post first" discussions now get a clear step.
- **Bad data:** I fed it broken items on purpose. One strange item no longer stops the whole email.
- **Teacher's words:** instructions stay exactly as the teacher wrote them, and a low grade shows the regrade rule.
- **Busy days:** on a heavy day the email names the one task that is cheapest to skip.
- **Catching up:** missing work is sorted by the points I can still get back.
- **End of term:** final grades and my term GPA show once, not every day.
- **Late work:** each assignment shows its late rule, if Canvas still accepts it, and what a late upload would cost.
- **Final check:** 151 tests pass, and hundreds of runs on random broken data were clean.

## This website

I built this site from zero: a dark UTA-colored home page, project blogs, smooth transitions and a terminal with games. A big horse in the background never looked right, so I removed it.

Then I gave people a reason to come back: a daily coding question, badges, search with `/`, and one post a day like this one.

In the afternoon it went live on GitHub Pages. Now every change is one push.

In the evening I made it easier for first-time visitors: the main terminal commands are buttons now, and the daily question folds into one line.

## What I learned

More is not always better. Every new part of the email and the site had to answer one question: does it help the person reading it?

Step by step: [Canvas build log](/projects/canvas-daily-assistant/) and [website build log](/projects/this-website/).
