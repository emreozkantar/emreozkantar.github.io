# emreozkantar.github.io

My personal website and "what I learned today" blog. It is a plain [Jekyll](https://jekyllrb.com/) site, so GitHub Pages builds it by itself on every push. No build step, no Actions needed.

## Two kinds of writing

- **Daily posts** (`_posts/`): exactly **one** "what I learned today" post per day. Short, for anyone.
- **Build notes** (`_notes/<project>/`): as many as I want, step by step. They show up as the "Build log" on each project page.

### Add the daily post

1. Make `_posts/YEAR-MONTH-DAY-short-title.md`, for example `_posts/2026-12-15-first-real-canvas-run.md`. One file per day.
2. Paste this at the top and fill it in:

```markdown
---
layout: post
title: "First real run with my Canvas token"
date: 2026-12-15 08:00:00 -0600
no_time: true
tags: [canvas-assistant]
summary: "One sentence that shows in the post list."
learned:
  - "One short thing I learned today."
---

What I did today, in a few short paragraphs.
```

### Add a build note

1. Make `_notes/canvas-daily-assistant/short-title.md` (the folder name is the project's `key`).
2. Paste this at the top:

```markdown
---
title: "Making errors friendly"
project: canvas-daily-assistant
date: 2026-12-15 14:30:00 -0600
summary: "One sentence for the build log."
learned:
  - "One short thing this step taught me."
---
```

3. Commit and push. It shows up in a minute or two.

Notes:
- `date` decides the order. `-0600` is Texas time (CST); use `-0500` in summer. A date in the future is skipped until that time comes.
- `tags` on daily posts make the filter buttons on the blog page and the project chips.
- New project? Add a file in `_projects/` with a `key:`, and an entry in `_data/projects.yml`.

## Daily byte

The home page asks one small coding question a day from `_data/bytes.yml`. Add more questions there. Run the code first and make sure `answer` (counted from 0) is right; the page shuffles the options itself.

## Change the rest

| What | Where |
| --- | --- |
| Name, school, major, class year, college, GPA, intro | `_config.yml` |
| Social links (GitHub, LinkedIn, email) | `_data/socials.yml` |
| Projects (set `show: false` to hide one) | `_data/projects.yml` |
| Skills | `_data/skills.yml` |
| About and Now text | `index.html` |
| Colors and layout | `assets/css/style.css` |
| Terminal, heatmap, badges, search, daily byte | `assets/js/main.js` |
| Daily byte questions | `_data/bytes.yml` |
| Share picture and phone icon | `assets/og-image.png`, `assets/apple-touch-icon.png` |

## Little extras

- Use the terminal on the home page: type `help`, or tap a command under it. Try `snake`, `matrix`, `coffee` and `sudo hire emre`. Tab completes a command and the arrow keys bring back old ones.
- Try `daily`, `answer A` and `badges` in the terminal.
- Press `/` (or Ctrl K) on any page to search posts, notes and projects.
- There are 14 badges to unlock. Click the trophy at the top to see them. Progress stays in the visitor's own browser.
- Click the horseshoe at the bottom of any page. Go Mavs!

## Run it on your computer (optional)

```bash
gem install jekyll -v 3.10.0
gem install kramdown-parser-gfm jekyll-feed jekyll-seo-tag webrick
jekyll serve
```

Then open http://localhost:4000.

Colors follow UTA's brand colors (UTA Blue #0064B1, UTA Orange #F58025, navy #003865). The horseshoe is my own drawing, not an official UTA logo. This is a personal site, not an official UTA website.
