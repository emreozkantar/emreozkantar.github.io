---
title: "1320T Live Chat"
subtitle: "A small live chat app, with a terminal client I wrote in C"
order: 3
status: Done
started: 2026-04-05
finished: 2026-04-26
role: "Team of 2. My part: the C terminal client"
course: "CSE 1320, Intermediate Programming (final project, Spring 2026)"
stack: [C, libcurl, HTTP, JSON]
key: 1320t-live-chat
summary: "A live chat app built by a team of two: a TypeScript server and web page, and a terminal client in C. I wrote the C client, which polls the server, reads the JSON by hand and keeps a log of the chat."
---

## The project

1320T Live Chat was our final project for CSE 1320 (Intermediate Programming) in Spring 2026. It is a small chat app that we built as a team of two. People type messages on a web page, and everyone sees them a moment later.

It has three parts:

| Part | What it does |
| --- | --- |
| Server (TypeScript, Express) | Keeps the messages in memory and gives them out with a small API |
| Web page (TypeScript) | A form to send messages and a live feed |
| `cli/chat.c` | **My part:** a terminal client in C that shows the chat live |

The API is simple. `POST /api/messages` sends a message with a name and a text. `GET /api/messages?since=ID` returns every message newer than `ID`. That one idea, "give me what's new since the last one I saw", is what all the clients use.

## My part: the C client

The C client lets you follow the chat from a terminal, with no browser. You start it with the server address, or it uses `http://localhost:3000`.

Every 2 seconds it does the same loop:

1. Ask the server for messages newer than the last id it saw.
2. Read the answer and pull out each message.
3. Print it as `[name] text`, and remember the newest id.

### Talking to the server with libcurl

I used **libcurl** for HTTP. The answer can arrive in pieces, so a small write callback keeps adding each piece to a growing buffer with `realloc`, and keeps it ending with `'\0'` so it is always a valid C string. Each request has a 5 second timeout, and an error answer from the server counts as a failed fetch, so the loop just tries again 2 seconds later.

### Reading JSON by hand

C has no built-in JSON, so the client reads it with three small helpers I wrote:

- **`json_int`** finds `"id":` and reads the number after it.
- **`json_str`** finds `"username":"` or `"text":"` and copies the text until the closing quote. It also handles escaped characters like `\"`, `\\` and `\n`.
- **`parse_messages`** walks through the answer object by object, from `{` to `}`, and fills an array of `Message` structs.

```c
typedef struct {
    int  id;
    char username[MAX_USERNAME];
    char text[MAX_TEXT];
} Message;
```

Every copy has a size limit, so a long name or message is cut instead of writing past the end of the array.

### A log of the chat

Each message is also written to `chat_log.txt`, so the chat is still there after you close the window. On Windows the file goes next to the `.exe`, and each run starts with a `--- session started ---` line.

### Building it

The project has a `Makefile` with `-Wall -Wextra -std=c11 -pedantic`, so the compiler warns about anything suspicious. It is set up for Windows with gcc from MSYS2, and `chat.exe` sits next to the DLLs it needs.

## What I learned

- **Polling is the simplest kind of "live".** Asking "anything new since id X?" every 2 seconds is easy to build and easy to debug.
- **Memory is your job in C.** A growing buffer, `realloc`, and always keeping the closing `'\0'`.
- **A parser has to handle escapes.** A quote inside a message is sent as `\"`, so `json_str` can't just stop at the first quote.
- **A clear API makes teamwork easy.** My client only needs one endpoint from the server, so it doesn't depend on how the rest is built.

## If I did it again

Looking at the code again today, I would change a few things:

- Use a real JSON library like cJSON. My parser stops an object at the first `}`, so a message that has `}` in its text can confuse it.
- Make it build on Linux and macOS too. Right now it uses `MAX_PATH`, which only exists on Windows.
- Check the result of `malloc` and `realloc`, and add a clean way to quit with Ctrl+C.
