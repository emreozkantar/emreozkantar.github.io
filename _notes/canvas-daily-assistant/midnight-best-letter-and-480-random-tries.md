---
project: canvas-daily-assistant
title: "Midnight, the best letter left, and 480 random tries"
date: 2026-12-14 12:12:00 -0600
round: 29
tags: [canvas-assistant, testing, grades]
summary: "A 12:00 AM due time now reads as \"tonight at midnight\", the grade table shows the best letter still possible, and the assistant survived 480 runs on random broken Canvas data."
learned:
  - "12:00 AM is confusing. Say \"tonight at midnight\" instead."
  - "Random tests find crashes that my own test cases did not think of."
---

## 12:00 AM is tricky

A due time of 12:00 AM belongs to the very start of a day, so it is easy to read it one day wrong. The email now says "tonight at midnight" for these.

## The best letter still possible

If an A is no longer possible in a course, the grade table now shows the best letter I can still reach with the exam.

## Late penalties in the grade math

The late penalty is now part of the grade math, so I can see how many points a late upload would really cost.

## 480 random tries

The assistant was run 480 times on random, broken Canvas data. The crashes it found were fixed, and the last runs were clean. This is called fuzz testing.

## What I learned

My own tests only check the cases I can imagine. Random data tries the cases I did not imagine.
