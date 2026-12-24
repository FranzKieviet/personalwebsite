---
# HOW TO USE: copy this file to content/devlogs/<your-project>.md (no leading "_").
# The file name becomes the URL: content/devlogs/my-app.md  ->  /devlog/my-app
# Files starting with "_" (like this one) are never published.
#
# Only title and summary are required. Delete any line you don't need; it just won't show.

title: Project Name
summary: One sentence on what it does and who it's for.

# Header image (wide works best, about 16:6). Put images in public/devlogs/<your-project>/
coverImage: /devlogs/your-project/cover.png

# Links shown as buttons in the header
liveUrl: https://franzkieviet.com/your-project
# One repo:   githubUrl: https://github.com/FranzKieviet/your-project
# Several repos (each gets its own "GitHub: <label>" button):
github:
  - { label: UI, url: https://github.com/FranzKieviet/your-project-ui }
  - { label: API, url: https://github.com/FranzKieviet/your-project-api }

# Quick facts row in the header
status: Live            # e.g. Live, In progress, Archived
role: Solo project      # e.g. Solo project, Team of 3 (backend lead)
timeline: Sep – Dec 2026
published: 2026-12-07   # YYYY-MM-DD, shown as "Dec 7, 2026"

# Up to ~3 short results, shown as small stat cards. Keep each under ~6 words.
highlights:
  - Covers all of California
  - Loads in under 1 second
  - Runs for under $5 a month

techStack: [Python, React, AWS]
---

<!--
  SECTIONS
  - Every "## Heading" becomes a collapsible card. Only the first one starts open; the others show
    their first paragraph as a one-line preview, so lead each section with a strong summary sentence.
  - "### Subheading" inside a section shows as a small heading when the section is open (no extra clicks).
    If a section is very short, merge it into its neighbour instead of giving it its own card.
  - Images: ![Alt text](/devlogs/your-project/image.png "Caption"). Clicking opens them full size.
    Put several images on consecutive lines (no blank line between) to show them side by side.

  UPDATES
  - A heading like "## Dev Log, 12/7/2026: What changed" or "## Update, 2026-12-07: What changed"
    is listed under Updates (with a date badge) instead of with the main sections.
-->

## Goal

Start with the problem in one or two sentences. This first paragraph is the preview people see before they open the section.

## Scoping

What was in scope, and what wasn't.

![Sketch of the main screen](/devlogs/your-project/sketch.png "First sketch")

## Design

A short overview of the architecture.

### Key decision one

Why you chose it, and what you traded off.

### Key decision two

Why you chose it, and what you traded off.

## Challenges

What went wrong, and how you got around it.

## Result

What shipped, with a screenshot or two.

## Reflections

What you'd do differently next time.

## Update, 2026-12-07: First update after launch

What changed, why, and what's next.
