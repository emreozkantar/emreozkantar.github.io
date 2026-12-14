---
project: 1320t-live-chat
title: "Looking back at my C chat client"
date: 2026-12-14 10:55:00 -0600
tags: [c, review]
summary: "I read my C client again to write this project page, and found three things I would fix today."
learned:
  - "Reading your own old code is a cheap code review."
  - "A hand-written parser works for the data you expect, not for every case."
---

Today I added 1320T Live Chat to my site, so I read my part, `chat.c`, from top to bottom again. We built the project in April 2026, from the 5th to the 26th.

## What still holds up

- The code is split into small functions: init, fetch, process, display, cleanup. Each one does one thing.
- A `ChatClient` struct keeps everything the client needs in one place: the server address, the last id, the curl handle, the buffer and the log file.
- Every string copy has a size limit.

## What I would fix

1. **The JSON parser.** It ends an object at the first `}` it finds. If someone sends a message with `}` in it, the rest of that message is lost. A small library like cJSON would fix this.
2. **Only Windows.** The log path uses `MAX_PATH`, which comes from `windows.h`. On Linux or macOS it would not compile.
3. **No clean exit.** The loop runs forever, so the cleanup code never runs. Catching Ctrl+C would let it close the log file properly.

## What I learned

Reading old code is a good test. If I can still follow it, the structure was good. If I find bugs, I learned something since then.
