---
layout: post
title: "SpendSmart is done"
date: 2026-11-29 12:00:00 -0600
no_time: true
tags: [spendsmart, java, oop]
summary: "The project is finished. My Budget class keeps the limits safe and gives the warning when a category goes over budget."
learned:
  - "Encapsulation is about trust: the limits are private and I only give out a copy."
  - "An EnumMap is a simple and fast way to store one value for each enum category."
  - "Check bad input early and throw an exception, so wrong data never gets in."
  - "A class that does not print is easier to reuse. Main decides what to show."
---

SpendSmart is finished. Here is what my part, Budget.java, does in the final app.

## My part

- **Category enum:** INCOME, FOOD, HOUSING, TRANSPORT, SCHOOL and OTHER. The whole app uses it.
- **Limits:** I keep one limit for each category in an `EnumMap`. The map is private.
- **setLimit:** it says no to a limit for INCOME, a negative limit, or a number that is not finite. It throws an `IllegalArgumentException`, and the menu shows an "Invalid input" message.
- **spent:** adds up all the expenses in one category.
- **status:** returns a line like `Spent $120.00 / $100.00 | OVER BUDGET`, or "Within budget", or "No limit set".
- **getLimits:** returns a copy of the map, so the code that saves the file can read the limits but cannot change mine.

## How it fits with the team

After every new expense, the menu prints my status line for that category. When the app saves, the report part reads the limits from `getLimits()`. In our test, $500 income, a $100 food limit and a $120 grocery expense gave the OVER BUDGET warning and a $380 balance.

## What I learned

The best thing my class does is not printing anything. It only returns answers, and the rest of the app decides how to show them. That made it easy for my teammates to use my code without asking me how it works inside.
