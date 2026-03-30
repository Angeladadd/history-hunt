# Agents

Guidelines for AI agents working on this project.

## Project Overview

History Hunt is a static map-based website for exploring historical tourism sites. The first edition covers World War II locations in the UK. It runs on GitHub Pages with zero build step.

## Architecture

- **Pure HTML/CSS/JS** — no frameworks, no bundlers, no Node.js
- **Leaflet.js** via CDN for interactive maps
- **CARTO Light tiles** on OpenStreetMap data — no API keys
- **GeoJSON** in `data/locations.json` for all site data
- **GitHub Actions** deploys to GitHub Pages on push to `main`

```
history-hunt/
├── index.html
├── css/style.css
├── js/app.js
├── data/locations.json
├── .github/workflows/deploy.yml
├── README.md
├── Agents.md
└── LICENSE
```

## Design Principles

Keep the UI human. Do not produce output that looks like a generic AI template.

- **No emojis** in the UI — not in headers, markers, buttons, or labels
- **No dark neon themes** — use warm, muted, natural colour palettes
- **Serif headings** (Playfair Display) paired with a readable body font (Source Sans 3)
- **Simple map markers** — small coloured circles, not emoji teardrops or oversized pins
- **Light map tiles** — the map should look like an actual map, not a tech dashboard
- **Restrained interactions** — no flashy animations, no slide-ins, minimal transitions
- **Uppercase small-caps** for metadata and filter labels
- **Flat borders** over rounded pills and glowing accents
- **Period-appropriate colours** — rust, olive, navy, parchment — chosen to fit the historical subject matter

## Code Style

- No build step. Every file must work as-is when served statically.
- Keep separation of concerns: data in `data/`, logic in `js/`, styles in `css/`, markup in root `index.html`.
- Do not add comments unless they clarify something non-obvious.
- Do not add libraries or dependencies unless strictly necessary. Justify any new dependency.
- Prefer editing existing files over creating new ones.

## Data

All site data lives in `data/locations.json` as a standard GeoJSON FeatureCollection. Each feature has:

- `name` — site name
- `category` — one of: `museum`, `command-centre`, `intelligence`, `military-site`, `bombing-site`, `memorial`
- `city` — nearest city or region
- `description` — 1–2 sentence factual description
- `year` — relevant date or date range
- `website` — official URL (can be empty string)
- `image` — image URL (can be empty string)
- `coordinates` — `[longitude, latitude]`

When adding new sites, use real locations with accurate coordinates. Do not fabricate descriptions.

## Workflow

- Keep things simple. Ship a working V1 before adding complexity.
- Commit frequently with descriptive messages.
- Deployment is automatic — push to `main` triggers GitHub Actions → GitHub Pages.
- When making changes, prefer minimal edits. Do not refactor unrelated code.

## Future Directions

The project may expand to cover other historical periods or regions. The architecture should stay flat and static as long as possible. Only introduce a build step or framework if the scope genuinely requires it.
