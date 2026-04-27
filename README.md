# Product Launch Tracker

Interactive design prototype of the Launch Command Center — a portfolio dashboard for tracking product launches across phases (Discovery, Define, Develop, Validate, Launch & Learn).

## What's here

- `index.html` — entry point, loads React + Babel via CDN and wires the screens
- `src/` — JSX screens and shared components (Babel-transpiled in browser)
- `docs/` — product spec (information architecture, screens & flows, data model, MVP feature list, visual direction, AI features, design brief)
- `design-export/` — original handoff bundle from Claude Design

## Screens

- **Portfolio** — KPI strip, launch heatmap table, AI insights panel, 30-day milestones
- **Launch · Overview** — hero with positioning, 5-phase progress with gates, stat cards, risks, activity
- **Launch · Timeline** — 12-month Gantt across phase swimlanes
- **New Launch Wizard** — 3-step positioning candidates with substantiation
- **Calendar** — month grid with launch-color filters
- **Empty state** — first-run setup checklist

## Run locally

Serve the directory with any static server:

```bash
npx serve .
# or
python3 -m http.server 3000
```

## Stack note

This is a prototype — React + Babel via CDN, no build step. Production rebuild would target a Next.js or Vite app with the same visual language.
