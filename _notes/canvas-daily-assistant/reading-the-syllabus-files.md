---
project: canvas-daily-assistant
title: "Reading the syllabus files"
date: 2026-12-26 14:45:00 -0600
round: 35
tags: [canvas-assistant, syllabus, grades]
summary: "My assistant now finds and reads each course's syllabus, and uses its grade breakdown when it gives one. 210 tests pass. It has not run on my real Canvas yet."
learned:
  - "The rules for a grade are often in a file, not in Canvas settings."
  - "If you can't read a number, quote the words instead of guessing."
---

A grade share in my last report looked wrong. The code was fine: Canvas itself counted it that way. The real rules were in the syllabus, so now the assistant reads it.

## Where it looks

- the course's Syllabus page, and a file linked from it
- a module file or page with "syllabus" in its name
- the course Files and Pages

It reads PDF, Word (.docx), HTML and plain text. It can't read slides or scanned PDFs. If a file can't be read, the report still comes and says why.

## What it does with it

- **Grade shares:** if the syllabus gives a breakdown, like "Exams 40%" or point totals, the course grade follows it. Each part is matched to the Canvas assignments by name. Work the syllabus doesn't count gets 0%.
- **Two numbers:** if Canvas says something different, the report shows both.
- **No guessing:** if it can't find a breakdown, it quotes the syllabus words as they are.
- **Which file:** under each course, the report says which syllabus it read, or why it found none.

## Where it stands

210 tests pass and the code is on GitHub. It has not run on my real Canvas yet, and I have not tried it on a real syllabus file. The next real report will show if it works.

## What I learned

When the tool and the data disagree, look for the place where the real rule is written.
