---
project: canvas-daily-assistant
title: "Picking a project I will actually use"
date: 2026-12-13 08:00:00 -0600
round: 1
tags: [canvas-assistant, planning]
summary: "I wanted a big project, not a homework clone. The idea: an assistant that reads my Canvas and tells me what to do today."
learned:
  - "Canvas has an API, and one access token is enough. No MFA code every time."
  - "UTA uses A=4, B=3, C=2, D=1, F=0 with no plus or minus."
  - "At UTA the second digit of a course number is usually the credit hours (CSE 3318 = 3)."
  - "Pick the language that fits the job, not the one you used last."
---

Today I started a new project with Claude, an AI assistant. I describe what I want, Claude writes most of the code, and I learn from every round. This blog is my notebook for that.

At first I asked for a Java project in the same style as SpendSmart, my CSE 1325 team project. The first idea was a fitness tracker. It worked, but I didn't care about it. So I changed the plan.

The new idea: a program that looks at my Canvas every morning, finds my assignments, puts the long and important ones first, and emails me a report. When I open my mail I should know "today I do this". It should also make a calendar file I can subscribe to, and pick up important announcements from my professors. Later I added grade tracking, a UTA-style GPA calculator, and a list of missed work.

## What I learned

- **Canvas has an API.** My Canvas login needs a PIN or SMS code, but the program doesn't log in like a person. I create an access token once in Canvas settings, and the program uses it.
- **UTA grades are simple.** A=4, B=3, C=2, D=1, F=0, no plus or minus. The second digit of a course number is usually the credit hours.
- **Lecture transcripts are hard.** Echo360 and Teams have no student API, so the safe way is to download the transcript file and let the program scan it for words like "exam", "quiz" or "graded".
- **Language choice matters.** I told Claude Java is not required. We moved to Python, because email, JSON and calendar files are much shorter there, and GitHub Actions can run it every morning for free.
