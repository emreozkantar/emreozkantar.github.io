---
project: canvas-daily-assistant
title: "Weights that disagree and flat late rules"
date: 2026-12-14 11:50:00 -0600
round: 27
tags: [canvas-assistant, grades, features]
summary: "The assistant warns when the teacher's grade weights do not match Canvas, hides late rules that cannot apply, handles flat late penalties, and points out extra credit events that are today or tomorrow."
learned:
  - "When two sources disagree, show the problem instead of picking one quietly."
  - "Hide information that cannot help me today."
---

## When the weights do not match

A course has grade weights, like how much homework or exams count. Sometimes the weights the teacher gave for the course are not the same as the ones set up in Canvas. Now the assistant warns me when they do not match, so my grade math does not trust the wrong numbers.

## Late rules that cannot apply

If Canvas closes an assignment at the due date, a late rule does not matter, because I cannot upload late anyway. In that case the late rule is now hidden.

## Flat late penalties

Not every late rule takes points per day. Some take a fixed amount, for example 20% off if it is up to 2 days late. The assistant now does the math for this kind of rule too.

## Extra credit coming up

If an extra credit event is today or tomorrow, the email now says so.

## What I learned

When the data disagrees with itself, the honest thing is to tell the user, not to guess which side is right.
