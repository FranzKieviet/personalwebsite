<p align="center">
  <img src="public/franz-logo-bart-theme.png" alt="Franz Kieviet logo" width="120" />
</p>

<h1 align="center">franzkieviet.com</h1>

<p align="center">
  My personal website: who I am, where I've worked, and what I've built.<br />
  Built from scratch with Next.js, React and TypeScript, and themed around Bay Area transit.
</p>

<p align="center">
  <a href="https://franzkieviet.com"><b>Visit the site</b></a> ·
  <a href="https://franzkieviet.com/resume">Resume</a> ·
  <a href="https://linkedin.com/in/franz-kieviet">LinkedIn</a> ·
  <a href="mailto:franz.c.kieviet@gmail.com">Email</a>
</p>

---

## About me

I'm Franz Kieviet, a software engineer. I like building things people actually use, and I care about the small details that make software feel good. This site is where I show that, down to how the trains pull into the station.

If you're hiring or just want to say hi, [email me](mailto:franz.c.kieviet@gmail.com) or reach out on [LinkedIn](https://linkedin.com/in/franz-kieviet).

## What's on the site

- **About, Experience and Projects.** A quick look at my background, the teams I've worked on, and things I've built.
- **Dev logs.** Longer write-ups on my projects, covering the problem, the design decisions and what I learned. The first is [Busable](https://franzkieviet.com/busable), an app that shows you your nearest bus stops, what they serve and where they can take you.
- **Custom SVG artwork.** The trains, the station scene and my Ragdoll cat (who peeks out from buttons and cards as you hover over them) were all made for this site.

## Engineering highlights

Some of the parts I'm proudest of:

- **One train, shown in two places.** Trains cross the bottom of the screen and then pull into the station in the About section. A small state machine in a React context ([`TrainDispatcher.tsx`](src/components/TrainDispatcher.tsx)) moves each trip through `bottom → handoff → station → idle`. The station step is skipped when the scene is off screen, so you never miss a train you would have seen.
- **Trains of any length from one SVG.** For trains like BART's Fleet of the Future, the train data marks where each car starts and ends, so a 4-car drawing can be stretched into a 6-car train without redrawing it ([`trains.ts`](src/lib/trains.ts)).
- **Day and night mode based on your local time.** The site switches itself between day and night at 7 AM and 6 PM. A tiny inline script sets the theme before the first paint, so the page never flashes the wrong colors. A toggle in the navbar overrides it for the rest of your visit ([`dayNight.ts`](src/lib/dayNight.ts)).
- **Dev logs written in Markdown.** Dev logs are Markdown files with frontmatter. They're parsed at build time into collapsible section cards and a dated updates timeline, so a new write-up is just a new `.md` file ([`devlogs.ts`](src/lib/devlogs.ts)).
- **One domain, several apps.** Other projects run as their own AWS Amplify apps. Next.js rewrites serve them under `franzkieviet.com/busable` and `/korean`, and `/resume` redirects to the latest PDF, so links never need updating ([`next.config.mjs`](next.config.mjs)).
- **Accessible by default.** Every animation respects `prefers-reduced-motion`, decorative art is hidden from screen readers, and the layout works from phone to desktop.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 with the React Compiler |
| Language | TypeScript |
| UI | Material UI, CSS Modules, custom SVG |
| Content | Markdown with `gray-matter` and `react-markdown` |
| Hosting | AWS Amplify |

## Project structure

```
content/devlogs/   Dev log write-ups in Markdown
public/            SVG artwork (trains, cat poses, scenes, section dividers) and logos
src/app/           Pages and layout (home, /devlog/[slug], 404)
src/components/    Page sections and animated pieces (trains, cat, day/night toggle)
src/lib/           Train data, day/night logic, dev log parsing, shared links
```

## Running it locally

You'll need Node.js 20 or newer.

```bash
git clone https://github.com/FranzKieviet/personalwebsite.git
cd personalwebsite
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).
