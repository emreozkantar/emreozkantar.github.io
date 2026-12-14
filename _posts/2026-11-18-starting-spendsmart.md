---
layout: post
title: "Starting SpendSmart"
date: 2026-11-18 12:00:00 -0600
no_time: true
tags: [spendsmart, java, teamwork]
summary: "Our CSE 1325 team project starts today: a budget tracker for students in Java. My part is the budget."
learned:
  - "Splitting the app into three files gives each person in the team a clear part."
  - "My file is Budget.java: the Budget class and the Category enum."
---

Today we started SpendSmart, our final team project for CSE 1325 (Object-Oriented Programming).

## The idea

A small Java app that runs in the terminal. You add your income and expenses, set a spending limit for a category like food, and the app warns you when you go over it. Everything is saved to a file, so it is still there next time.

## How we split it

We are three people, and the app is split into three source files, one for each of us:

- **Main.java:** the menu, the user input and the transactions.
- **Budget.java:** the budget limits for each category. This one is mine.
- **FinancialReport.java:** the report and saving to a file.

## What I learned

A team project is easier when everyone owns one part with a clear job. My job is simple to say: keep the limits, and tell the rest of the app how much was spent in a category and if it is over the limit.
