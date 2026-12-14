---
project: this-website
title: "Going live"
date: 2026-12-14 10:15:00 -0600
tags: [website, github-pages]
summary: "The site is now public at emreozkantar.github.io. Every change is a push, and GitHub Pages builds it in about a minute."
learned:
  - "A public repo shows everything in it, so check every file before the first push."
  - "If updating is one command, you actually update."
---

Until today the site only lived on my computer. Now anyone can open it.

## How it works

- I made a public GitHub repo with a special name: `<username>.github.io`. GitHub Pages turns a repo with that name into a website at the same address.
- Later the same day I changed my GitHub username to `emreozkantar`, so the site moved to `emreozkantar.github.io`. A short address with my real name is easier to share.
- Pages builds the Jekyll site by itself. I push, and about a minute later the new version is live.
- The `sitemap.xml` and `robots.txt` I added earlier help search engines find the pages.

## Before the first push

A public repo means people can read every file, not just the pages. So before pushing I went through everything and removed one entry that was not ready to be public.

## After

- The footer now links to the source code. If someone likes a part of the site, they can see how it works.
- Updating is one small script: copy the site, commit, push. That makes "one post a day" easy to keep.

## What I learned

Publishing is not the hard part. Deciding what should *not* be public is.
